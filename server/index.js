const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] },
});

// In-memory rooms store
const rooms = {};

const ROOM_FORMATS = {
  classic: { key: 'classic', label: '100Cr / 11 / 4', budget: 1000000000, maxSquad: 11, maxOverseas: 4 },
  mega: { key: 'mega', label: '200Cr / 20 / 7', budget: 2000000000, maxSquad: 20, maxOverseas: 7 },
};
const DEFAULT_FORMAT_KEY = 'mega';
const TIMER_MAX = 15;

function getRoomFormat(formatKey) {
  return ROOM_FORMATS[formatKey] || ROOM_FORMATS[DEFAULT_FORMAT_KEY];
}

function genCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'IPL';
  for (let i = 0; i < 3; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getRoomPublic(room) {
  return {
    code: room.code,
    status: room.status,
    participants: room.participants.map(p => ({
      id: p.id,
      name: p.name,
      budget: p.budget,
      squad: p.squad,
      isHost: p.isHost,
    })),
    currentPlayerIndex: room.currentPlayerIndex,
    currentPlayer: room.auctionOrder ? room.auctionOrder[room.currentPlayerIndex] : null,
    currentBid: room.currentBid,
    currentBidder: room.currentBidder,
    timerVal: room.timerVal,
    feed: room.feed,
    settings: room.settings,
    totalPlayers: room.auctionOrder ? room.auctionOrder.length : 0,
  };
}

function clearRoomTimer(room) {
  if (room.timerInterval) {
    clearInterval(room.timerInterval);
    room.timerInterval = null;
  }
}

function startRoomTimer(roomCode) {
  const room = rooms[roomCode];
  if (!room) return;
  clearRoomTimer(room);
  room.timerVal = TIMER_MAX;

  room.timerInterval = setInterval(() => {
    const r = rooms[roomCode];
    if (!r) return;
    r.timerVal--;
    io.to(roomCode).emit('timer:tick', { timerVal: r.timerVal });
    if (r.timerVal <= 0) {
      clearRoomTimer(r);
      resolveCurrentBid(roomCode);
    }
  }, 1000);
}

function resolveCurrentBid(roomCode) {
  const room = rooms[roomCode];
  if (!room || room.status !== 'auction') return;

  const player = room.auctionOrder[room.currentPlayerIndex];
  if (room.currentBidder !== null) {
    const winner = room.participants.find(p => p.id === room.currentBidder);
    if (winner) {
      winner.budget -= room.currentBid;
      winner.squad.push({ ...player, pricePaid: room.currentBid });
      const msg = `SOLD: ${player.name} → ${winner.name} for ₹${(room.currentBid / 10000000).toFixed(1)}Cr`;
      room.feed.unshift(msg);
      if (room.feed.length > 40) room.feed.pop();
      io.to(roomCode).emit('player:sold', {
        player, winner: { id: winner.id, name: winner.name },
        amount: room.currentBid,
        roomState: getRoomPublic(room),
      });
    }
  } else {
    const msg = `UNSOLD: ${player.name}`;
    room.feed.unshift(msg);
    if (room.feed.length > 40) room.feed.pop();
    io.to(roomCode).emit('player:unsold', { player, roomState: getRoomPublic(room) });
  }

  setTimeout(() => {
    const r = rooms[roomCode];
    if (!r) return;
    r.currentPlayerIndex++;
    if (r.currentPlayerIndex >= r.auctionOrder.length) {
      r.status = 'finished';
      io.to(roomCode).emit('auction:end', { roomState: getRoomPublic(r) });
    } else {
      r.currentBid = r.auctionOrder[r.currentPlayerIndex].basePrice;
      r.currentBidder = null;
      io.to(roomCode).emit('player:next', { roomState: getRoomPublic(r) });
      startRoomTimer(roomCode);
    }
  }, 2500);
}

io.on('connection', (socket) => {
  console.log('Connected:', socket.id);

  // Create room
  socket.on('room:create', ({ name, formatKey }, cb) => {
    let code;
    do { code = genCode(); } while (rooms[code]);

    const settings = getRoomFormat(formatKey);

    rooms[code] = {
      code,
      status: 'lobby',
      participants: [{ id: socket.id, name, budget: settings.budget, squad: [], isHost: true }],
      auctionOrder: null,
      currentPlayerIndex: 0,
      currentBid: 0,
      currentBidder: null,
      timerVal: TIMER_MAX,
      timerInterval: null,
      feed: [],
      settings,
    };

    socket.join(code);
    socket.roomCode = code;
    cb({ success: true, code, roomState: getRoomPublic(rooms[code]), myId: socket.id });
  });

  // Join room
  socket.on('room:join', ({ name, code }, cb) => {
    const room = rooms[code];
    if (!room) return cb({ success: false, error: 'Room not found' });
    if (room.status !== 'lobby') return cb({ success: false, error: 'Auction already started' });
    if (room.participants.length >= 8) return cb({ success: false, error: 'Room is full (max 8)' });

    room.participants.push({ id: socket.id, name, budget: room.settings.budget, squad: [], isHost: false });
    socket.join(code);
    socket.roomCode = code;

    io.to(code).emit('room:updated', { roomState: getRoomPublic(room) });
    cb({ success: true, code, roomState: getRoomPublic(room), myId: socket.id });
  });

  // Start auction (host only)
  socket.on('room:start', (cb) => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room) return cb && cb({ error: 'Room not found' });

    const me = room.participants.find(p => p.id === socket.id);
    if (!me || !me.isHost) return cb && cb({ error: 'Only host can start' });

    try {
      // Load players
      const { PLAYERS, shuffle: sh } = require('./players');
      room.auctionOrder = sh(PLAYERS);
      room.status = 'auction';
      room.currentPlayerIndex = 0;
      room.currentBid = room.auctionOrder[0].basePrice;
      room.currentBidder = null;

      io.to(code).emit('auction:started', { roomState: getRoomPublic(room) });
      startRoomTimer(code);
      cb && cb({ success: true });
    } catch (err) {
      console.error('Failed to start auction:', err);
      cb && cb({ error: 'Failed to start auction. Please try again.' });
    }
  });

  // Place bid
  socket.on('bid:place', ({ amount }, cb) => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || room.status !== 'auction') return cb && cb({ error: 'Not in auction' });

    const bidder = room.participants.find(p => p.id === socket.id);
    const { maxSquad, maxOverseas } = room.settings;
    if (!bidder) return cb && cb({ error: 'Not in room' });
    if (bidder.squad.length >= maxSquad) return cb && cb({ error: 'Squad full' });
    
    // Check overseas player limit
    const player = room.auctionOrder[room.currentPlayerIndex];
    const overseasCount = bidder.squad.filter(p => p.nationality === 'Overseas').length;
    if (player.nationality === 'Overseas' && overseasCount >= maxOverseas) return cb && cb({ error: `Max ${maxOverseas} overseas players allowed` });
    
    if (amount <= room.currentBid) return cb && cb({ error: 'Bid must be higher' });
    if (amount > bidder.budget) return cb && cb({ error: 'Not enough budget' });
    if (amount - room.currentBid < 2000000) return cb && cb({ error: 'Min increment ₹20L' });

    room.currentBid = amount;
    room.currentBidder = socket.id;

    const msg = `${bidder.name} bid ₹${(amount / 10000000).toFixed(2)}Cr on ${player.name}`;
    room.feed.unshift(msg);
    if (room.feed.length > 40) room.feed.pop();

    io.to(code).emit('bid:updated', {
      currentBid: room.currentBid,
      currentBidder: socket.id,
      bidderName: bidder.name,
      feed: room.feed,
      timerVal: room.timerVal,
    });

    cb && cb({ success: true });
  });

  // Pass bid (bidder exits current player)
  socket.on('bid:pass', (cb) => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || room.status !== 'auction') return cb && cb({ error: 'Not in auction' });

    const bidder = room.participants.find(p => p.id === socket.id);
    if (!bidder) return cb && cb({ error: 'Not in room' });

    if (room.currentBidder === socket.id) {
      // If this bidder was the highest bidder, find next highest
      const player = room.auctionOrder[room.currentPlayerIndex];
      const msg = `${bidder.name} passed on ${player.name}`;
      room.feed.unshift(msg);
      if (room.feed.length > 40) room.feed.pop();
      
      // Resolve with no winner if no other bidders
      room.currentBidder = null;
      room.currentBid = room.auctionOrder[room.currentPlayerIndex].basePrice;
      
      io.to(code).emit('bid:updated', {
        currentBid: room.currentBid,
        currentBidder: null,
        bidderName: null,
        feed: room.feed,
        timerVal: room.timerVal,
      });
    }
    cb && cb({ success: true });
  });

  // End auction (host only)
  socket.on('auction:end', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room) return;
    const me = room.participants.find(p => p.id === socket.id);
    if (!me || !me.isHost) return;
    clearRoomTimer(room);
    room.status = 'finished';
    io.to(code).emit('auction:end', { roomState: getRoomPublic(room) });
  });

  socket.on('disconnect', () => {
    const code = socket.roomCode;
    if (!code || !rooms[code]) return;
    const room = rooms[code];
    const idx = room.participants.findIndex(p => p.id === socket.id);
    if (idx !== -1) {
      const name = room.participants[idx].name;
      room.participants.splice(idx, 1);
      if (room.participants.length === 0) {
        clearRoomTimer(room);
        delete rooms[code];
      } else {
        if (idx === 0 && room.participants.length > 0) {
          room.participants[0].isHost = true;
        }
        io.to(code).emit('room:updated', { roomState: getRoomPublic(room), disconnected: name });
      }
    }
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`IPL Auction server running on port ${PORT}`));
