import { useState, useEffect, useRef, useCallback } from "react";
import { io } from "socket.io-client";
import { PLAYERS, getPhoto, fmtMoney, shuffle, ROLE_COLORS, TEAM_COLORS, BUDGET, TIMER_MAX, MAX_SQUAD, MAX_OVERSEAS, ROOM_FORMATS, DEFAULT_ROOM_FORMAT_KEY } from "./data/players";

// ─── SOCKET (change URL to your server in production) ───────────────────────
let socket = null;
function getSocket() {
  if (!socket) {
    socket = io(import.meta.env.VITE_SERVER_URL || "http://localhost:4000", {
      autoConnect: false,
    });
  }
  return socket;
}

// ─── PLAYER PHOTO ───────────────────────────────────────────────────────────
function PlayerPhoto({ name, photoUrl, size = 110, roleColor = "#f4a400", pulse = false }) {
  const [src, setSrc] = useState(photoUrl || getPhoto(name));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSrc(photoUrl || getPhoto(name));
    setFailed(false);
  }, [name, photoUrl]);

  const style = {
    width: size, height: size, borderRadius: "50%", overflow: "hidden", flexShrink: 0,
    border: `3px solid ${roleColor}`,
    boxShadow: pulse ? `0 0 0 3px ${roleColor}44, 0 0 20px ${roleColor}66` : `0 0 12px ${roleColor}55`,
    animation: pulse ? "ringPulse 1.2s ease-in-out infinite" : "none",
  };

  if (failed) {
    return (
      <div style={{ ...style, background: roleColor + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.4 }}>
        🏏
      </div>
    );
  }

  return (
    <div style={style}>
      <img
        src={src} alt={name}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
        onError={() => {
          const fb = `https://api.dicebear.com/8.x/avataaars/svg?seed=${encodeURIComponent(name)}&backgroundColor=111827&radius=50`;
          if (src !== fb) setSrc(fb); else setFailed(true);
        }}
      />
    </div>
  );
}

// ─── TIMER RING ──────────────────────────────────────────────────────────────
function TimerRing({ val, max = TIMER_MAX }) {
  const r = 34, circ = 2 * Math.PI * r;
  const pct = val / max;
  const color = val <= 5 ? "#e74c3c" : val <= 8 ? "#f39c12" : "#f4a400";
  return (
    <div style={{ position: "relative", width: 80, height: 80, margin: "12px auto" }}>
      <svg width="80" height="80" viewBox="0 0 80 80" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="40" cy="40" r={r} fill="none" stroke="#1e2d4a" strokeWidth="6" />
        <circle cx="40" cy="40" r={r} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={circ * (1 - pct)}
          style={{ transition: "stroke-dashoffset 0.9s linear, stroke 0.3s" }} />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue', cursive", fontSize: 28, color: "#fff" }}>
        {val}
      </div>
    </div>
  );
}

// ─── CSS ─────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --navy: #0a0f1e; --gold: #f4a400; --gold2: #ffd700;
    --card-bg: #0d1528; --surface: #111827; --border: #1e2d4a;
  }
  body { background: var(--navy); color: #fff; font-family: 'Rajdhani', sans-serif; min-height: 100vh; }
  .bebasFont { font-family: 'Bebas Neue', cursive; }
  @keyframes ringPulse { 0%,100%{box-shadow:0 0 0 3px #f4a40044,0 0 20px #f4a40066} 50%{box-shadow:0 0 0 6px #f4a40066,0 0 30px #f4a40099} }
  @keyframes popIn { from{transform:scale(.4);opacity:0} to{transform:scale(1);opacity:1} }
  @keyframes slideIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes confettiFall { to{transform:translateY(110vh) rotate(720deg);opacity:0} }

  .btn-gold { background: var(--gold); color: #0a0f1e; border: none; padding: 12px 32px; font-family: 'Bebas Neue', cursive; font-size: 22px; letter-spacing: 2px; cursor: pointer; border-radius: 4px; transition: all .2s; }
  .btn-gold:hover { background: var(--gold2); transform: scale(1.04); }
  .btn-outline { background: transparent; color: var(--gold); border: 2px solid var(--gold); padding: 10px 28px; font-family: 'Bebas Neue', cursive; font-size: 20px; letter-spacing: 2px; cursor: pointer; border-radius: 4px; transition: all .2s; }
  .btn-outline:hover { background: rgba(244,164,0,.1); }
  .input-field { background: #111827; border: 1px solid var(--border); color: #fff; padding: 10px 14px; font-family: 'Rajdhani', sans-serif; font-size: 16px; border-radius: 4px; width: 100%; outline: none; margin-bottom: 10px; }
  .input-field:focus { border-color: var(--gold); }
  .card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 10px; padding: 16px; }
  .bid-btn { background: #111827; border: 1px solid var(--gold); color: var(--gold); padding: 10px 6px; font-family: 'Bebas Neue', cursive; font-size: 16px; cursor: pointer; border-radius: 6px; transition: all .15s; letter-spacing: 1px; width: 100%; }
  .bid-btn:hover:not(:disabled) { background: rgba(244,164,0,.15); transform: scale(1.03); }
  .bid-btn:disabled { opacity: .3; cursor: not-allowed; }
  .bid-btn.danger { border-color: #e74c3c; color: #e74c3c; }
  .bid-btn.success { border-color: #2ecc71; color: #2ecc71; }
  .badge { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; letter-spacing: .5px; }
  .badge-live { background: rgba(231,76,60,.2); color: #e74c3c; animation: ringPulse 1.5s infinite; }
  .tag-in { background: rgba(55,138,221,.2); color: #85B7EB; }
  .tag-ov { background: rgba(244,164,0,.2); color: var(--gold); }
  .feed { height: 160px; overflow-y: auto; }
  .feed::-webkit-scrollbar { width: 4px; }
  .feed::-webkit-scrollbar-thumb { background: #1e2d4a; border-radius: 2px; }
  .squad-slot { display: flex; align-items: center; gap: 8px; padding: 5px 0; border-bottom: 1px solid #1a2540; font-size: 12px; }
  .squad-slot:last-child { border-bottom: none; }
  .sold-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.88); display: flex; align-items: center; justify-content: center; z-index: 999; }
  .sold-box { text-align: center; animation: popIn .4s ease; }
  .confetti-piece { position: fixed; width: 10px; height: 10px; border-radius: 2px; pointer-events: none; z-index: 1000; animation: confettiFall 2.5s ease-in forwards; }
`;

// ─── CONFETTI ─────────────────────────────────────────────────────────────────
function Confetti() {
  const colors = ["#f4a400","#ffd700","#378ADD","#639922","#7F77DD","#e74c3c","#2ecc71"];
  const pieces = Array.from({ length: 60 }, (_, i) => ({
    id: i, color: colors[i % colors.length],
    left: Math.random() * 100, delay: Math.random() * 0.8,
    size: 6 + Math.random() * 8, rotate: Math.random() * 360,
  }));
  return (
    <>
      {pieces.map(p => (
        <div key={p.id} className="confetti-piece" style={{
          left: p.left + "vw", top: "-20px", background: p.color,
          width: p.size, height: p.size,
          transform: `rotate(${p.rotate}deg)`,
          animationDelay: p.delay + "s",
        }} />
      ))}
    </>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home"); // home | lobby | auction | results
  const [myId, setMyId] = useState(null);
  const [roomState, setRoomState] = useState(null);
  const [timer, setTimer] = useState(TIMER_MAX);
  const [soldInfo, setSoldInfo] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [error, setError] = useState("");
  const [createName, setCreateName] = useState("");
  const [joinName, setJoinName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [customBid, setCustomBid] = useState("");
  const [bidError, setBidError] = useState("");
  const [panel, setPanel] = useState(null); // "create" | "join"
  const [selectedTeam, setSelectedTeam] = useState(null); // Team squad view
  const [landingComplete, setLandingComplete] = useState(false); // Landing page state
  const [selectedFormatKey, setSelectedFormatKey] = useState(DEFAULT_ROOM_FORMAT_KEY);

  // Demo mode (no server)
  const [demoMode, setDemoMode] = useState(false);
  const demoRef = useRef(null);
  const selectedRoomFormat = ROOM_FORMATS.find(f => f.key === selectedFormatKey) || ROOM_FORMATS[0];

  const me = roomState?.participants?.find(p => p.id === myId);

  // ── Socket setup ──────────────────────────────────────────────────────────
  useEffect(() => {
    const s = getSocket();
    s.on("room:updated", ({ roomState: rs }) => setRoomState(rs));
    s.on("auction:started", ({ roomState: rs }) => { setRoomState(rs); setTimer(TIMER_MAX); setPage("auction"); });
    s.on("bid:updated", ({ currentBid, currentBidder, bidderName, feed, timerVal }) => {
      setRoomState(prev => prev ? { ...prev, currentBid, currentBidder, feed } : prev);
    });
    s.on("timer:tick", ({ timerVal }) => setTimer(timerVal));
    s.on("player:sold", ({ player, winner, amount, roomState: rs }) => {
      setRoomState(rs);
      setSoldInfo({ player, winner, amount, unsold: false });
      if (winner.id === myId) setShowConfetti(true);
      setTimeout(() => { setSoldInfo(null); setShowConfetti(false); setTimer(TIMER_MAX); }, 2400);
    });
    s.on("player:unsold", ({ player, roomState: rs }) => {
      setRoomState(rs);
      setSoldInfo({ player, unsold: true });
      setTimeout(() => { setSoldInfo(null); setTimer(TIMER_MAX); }, 1800);
    });
    s.on("player:next", ({ roomState: rs }) => { setRoomState(rs); setTimer(TIMER_MAX); setBidError(""); });
    s.on("auction:end", ({ roomState: rs }) => { setRoomState(rs); setPage("results"); });
    return () => { s.off("room:updated"); s.off("auction:started"); s.off("bid:updated"); s.off("timer:tick"); s.off("player:sold"); s.off("player:unsold"); s.off("player:next"); s.off("auction:end"); };
  }, [myId]);

  // ── Demo mode ─────────────────────────────────────────────────────────────
  const startDemo = useCallback((name) => {
    const id = "demo-" + Math.random().toString(36).slice(2);
    const botNames = ["Kranthi", "Pardeep Sai", "Rahul", "Priya"];
    const participants = [
      { id, name, budget: BUDGET, squad: [], isHost: true },
      ...botNames.map((n, i) => ({ id: "bot-" + i, name: n, budget: BUDGET, squad: [], isHost: false, isBot: true })),
    ];
    const auctionOrder = shuffle(PLAYERS);
    const rs = { code: "DEMO01", status: "lobby", participants, currentPlayerIndex: 0, currentPlayer: auctionOrder[0], currentBid: auctionOrder[0].basePrice, currentBidder: null, timerVal: TIMER_MAX, feed: [], totalPlayers: auctionOrder.length };
    setMyId(id);
    demoRef.current = { auctionOrder, rs: { ...rs } };
    setRoomState(rs);
    setPage("lobby");
    setDemoMode(true);
  }, []);

  const startDemoAuction = useCallback(() => {
    const d = demoRef.current;
    if (!d) return;
    const rs = { ...d.rs, status: "auction", currentPlayer: d.auctionOrder[0], currentBid: d.auctionOrder[0].basePrice, currentBidder: null };
    d.rs = rs;
    setRoomState(rs);
    setTimer(TIMER_MAX);
    setPage("auction");
    runDemoTimer();
  }, []);

  const demoTimerRef = useRef(null);
  const demoStateRef = useRef(null);

  const runDemoTimer = useCallback(() => {
    clearInterval(demoTimerRef.current);
    let t = TIMER_MAX;
    setTimer(t);
    demoTimerRef.current = setInterval(() => {
      t--;
      setTimer(t);
      if (t <= 0) {
        clearInterval(demoTimerRef.current);
        resolveDemoBid();
      } else if (t <= 12) {
        // Bot bid chance
        maybeBotBid();
      }
    }, 1000);
  }, []);

  const maybeBotBid = useCallback(() => {
    const d = demoRef.current;
    if (!d) return;
    if (Math.random() > 0.25) return;
    const rs = demoStateRef.current || d.rs;
    const bots = rs.participants.filter(p => {
      const isEligible = p.isBot && p.id !== rs.currentBidder && p.squad.length < MAX_SQUAD && p.budget > rs.currentBid + 2000000;
      if (!isEligible) return false;
      // Check overseas limit
      if (rs.currentPlayer.nationality === 'Overseas') {
        const overseasCount = p.squad.filter(pl => pl.nationality === 'Overseas').length;
        return overseasCount < MAX_OVERSEAS;
      }
      return true;
    });
    if (!bots.length) return;
    const bot = bots[Math.floor(Math.random() * bots.length)];
    const inc = [2000000, 5000000, 10000000, 20000000, 50000000][Math.floor(Math.random() * 5)];
    const newBid = rs.currentBid + inc;
    if (newBid > bot.budget) return;
    const newFeed = [`${bot.name} bid ${fmtMoney(newBid)} on ${rs.currentPlayer.name}`, ...rs.feed].slice(0, 40);
    const newRs = { ...rs, currentBid: newBid, currentBidder: bot.id, feed: newFeed };
    demoStateRef.current = newRs;
    demoRef.current.rs = newRs;
    setRoomState(newRs);
    clearInterval(demoTimerRef.current);
    runDemoTimer();
  }, [runDemoTimer]);

  const resolveDemoBid = useCallback(() => {
    const d = demoRef.current;
    if (!d) return;
    const rs = demoStateRef.current || d.rs;
    const player = rs.currentPlayer;
    let newParticipants = rs.participants.map(p => ({ ...p }));

    if (rs.currentBidder) {
      const winner = newParticipants.find(p => p.id === rs.currentBidder);
      if (winner) {
        winner.budget -= rs.currentBid;
        winner.squad = [...winner.squad, { ...player, pricePaid: rs.currentBid }];
        setSoldInfo({ player, winner: { id: winner.id, name: winner.name }, amount: rs.currentBid, unsold: false });
        if (winner.id === myId) setShowConfetti(true);
      }
    } else {
      setSoldInfo({ player, unsold: true });
    }

    const nextIdx = rs.currentPlayerIndex + 1;
    setTimeout(() => {
      setSoldInfo(null); setShowConfetti(false);
      if (nextIdx >= d.auctionOrder.length) {
        const finalRs = { ...rs, participants: newParticipants, status: "finished" };
        setRoomState(finalRs);
        setPage("results");
      } else {
        const nextPlayer = d.auctionOrder[nextIdx];
        const newFeed = [`${rs.currentBidder ? newParticipants.find(p=>p.id===rs.currentBidder)?.name + ' won' : 'UNSOLD'}: ${player.name}`, ...rs.feed].slice(0, 40);
        const newRs = { ...rs, participants: newParticipants, currentPlayerIndex: nextIdx, currentPlayer: nextPlayer, currentBid: nextPlayer.basePrice, currentBidder: null, feed: newFeed, totalPlayers: d.auctionOrder.length };
        demoStateRef.current = newRs;
        demoRef.current.rs = newRs;
        setRoomState(newRs);
        setBidError("");
        setTimer(TIMER_MAX);
        runDemoTimer();
      }
    }, 2400);
  }, [myId, runDemoTimer]);

  const placeDemoBid = useCallback((amount) => {
    const d = demoRef.current;
    if (!d) return;
    const rs = demoStateRef.current || d.rs;
    const bidder = rs.participants.find(p => p.id === myId);
    if (!bidder) return;
    if (bidder.squad.length >= MAX_SQUAD) { setBidError("Your squad is full!"); return; }
    
    const currentPlayer = rs.currentPlayer;
    const overseasCount = bidder.squad.filter(p => p.nationality === 'Overseas').length;
    if (currentPlayer.nationality === 'Overseas' && overseasCount >= MAX_OVERSEAS) { setBidError(`Max ${MAX_OVERSEAS} overseas players allowed!`); return; }
    
    if (amount > bidder.budget) { setBidError("Not enough budget!"); return; }
    if (amount <= rs.currentBid) { setBidError("Bid must be higher than current!"); return; }
    setBidError("");
    const newFeed = [`${bidder.name} bid ${fmtMoney(amount)} on ${rs.currentPlayer.name}`, ...rs.feed].slice(0, 40);
    const newRs = { ...rs, currentBid: amount, currentBidder: myId, feed: newFeed };
    demoStateRef.current = newRs;
    demoRef.current.rs = newRs;
    setRoomState(newRs);
    clearInterval(demoTimerRef.current);
    runDemoTimer();
  }, [myId, runDemoTimer]);

  // Keep demoStateRef in sync
  useEffect(() => { if (demoMode && roomState) demoStateRef.current = roomState; }, [roomState, demoMode]);

  // ── Multiplayer actions ────────────────────────────────────────────────────
  const createRoom = () => {
    if (!createName.trim()) { setError("Enter your name"); return; }
    setError("");
    setSelectedTeam(null);
    const s = getSocket();
    s.connect();
    s.emit("room:create", { name: createName.trim(), formatKey: selectedFormatKey }, ({ success, code, roomState: rs, myId: id, error: err }) => {
      if (!success) { setError(err || "Failed to create room"); return; }
      setMyId(id); setRoomState(rs); setPage("lobby");
    });
  };

  const joinRoom = () => {
    if (!joinName.trim()) { setError("Enter your name"); return; }
    if (!joinCode.trim()) { setError("Enter room code"); return; }
    setError("");
    setSelectedTeam(null);
    const s = getSocket();
    s.connect();
    s.emit("room:join", { name: joinName.trim(), code: joinCode.trim().toUpperCase() }, ({ success, roomState: rs, myId: id, error: err }) => {
      if (!success) { setError(err || "Room not found"); return; }
      setMyId(id); setRoomState(rs); setPage("lobby");
    });
  };

  const startAuction = () => {
    if (demoMode) { startDemoAuction(); return; }
    setError("");
    getSocket().emit("room:start", ({ error: err }) => {
      if (err) setError(err);
    });
  };

  const placeBid = (amount) => {
    if (demoMode) { placeDemoBid(amount); return; }
    const rs = roomState;
    const newBid = rs.currentBid + amount;
    setBidError("");
    getSocket().emit("bid:place", { amount: newBid }, ({ error: err }) => {
      if (err) setBidError(err);
    });
  };

  const passBid = () => {
    if (demoMode) {
      setBidError("");
      return;
    }
    getSocket().emit("bid:pass", ({ error: err }) => {
      if (err) setBidError(err);
    });
  };

  const placeCustomBid = () => {
    const val = parseFloat(customBid);
    if (isNaN(val) || val <= 0) { setBidError("Enter valid amount"); return; }
    const inPaisa = Math.round(val * 10000000);
    if (demoMode) { placeDemoBid(inPaisa); } else {
      setBidError("");
      getSocket().emit("bid:place", { amount: inPaisa }, ({ error: err }) => { if (err) setBidError(err); });
    }
    setCustomBid("");
  };

  const endAuction = () => {
    if (demoMode) {
      clearInterval(demoTimerRef.current);
      setPage("results");
    } else { getSocket().emit("auction:end"); }
  };

  const resetAll = () => {
    clearInterval(demoTimerRef.current);
    setPage("home"); setRoomState(null); setMyId(null); setDemoMode(false);
    setPanel(null); setError(""); setBidError(""); setSoldInfo(null);
    setCreateName(""); setJoinName(""); setJoinCode("");
    setSelectedFormatKey(DEFAULT_ROOM_FORMAT_KEY);
    demoRef.current = null; demoStateRef.current = null;
    if (socket) { socket.disconnect(); }
  };

  const copyCode = () => {
    navigator.clipboard?.writeText(roomState?.code || "");
  };

  // ── Derived ────────────────────────────────────────────────────────────────
  const currentPlayer = roomState?.currentPlayer;
  const currentBid = roomState?.currentBid || 0;
  const currentBidderName = roomState?.participants?.find(p => p.id === roomState.currentBidder)?.name;
  const roomSettings = roomState?.settings || selectedRoomFormat;
  const roomBudget = roomSettings?.budget ?? BUDGET;
  const roomMaxSquad = roomSettings?.maxSquad ?? MAX_SQUAD;
  const roomMaxOverseas = roomSettings?.maxOverseas ?? MAX_OVERSEAS;
  const myBudget = me?.budget ?? roomBudget;
  const mySquad = me?.squad ?? [];
  const isHost = me?.isHost;
  const roleColor = currentPlayer ? (ROLE_COLORS[currentPlayer.role] || "#f4a400") : "#f4a400";
  
  // Squad composition breakdown
  const squadComposition = mySquad.reduce((acc, p) => {
    acc[p.role] = (acc[p.role] || 0) + 1;
    return acc;
  }, {});
  
  // Overseas player count
  const overseasCount = mySquad.filter(p => p.nationality === 'Overseas').length;
  const canBidOverseas = overseasCount < roomMaxOverseas;
  
  // Auction progress
  const totalPlayers = roomState?.totalPlayers || 247;
  const playersAuctioned = roomState?.currentPlayerIndex || 0;
  const auctionProgress = Math.round((playersAuctioned / totalPlayers) * 100);
  
  // Budget warning
  const budgetPercentage = roomBudget > 0 ? (myBudget / roomBudget) * 100 : 0;
  const budgetWarning = budgetPercentage < 20;

  // ── RENDER ─────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{CSS}</style>

      {/* ── TEAM SQUAD ── */}
      {selectedTeam && (
        <div style={{ minHeight: "100vh", padding: "30px 20px", background: "linear-gradient(135deg,#0a0f1e 0%,#0d1a35 60%,#0a0f1e 100%)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <button onClick={() => setSelectedTeam(null)} style={{ background: "transparent", border: "none", color: "#f4a400", cursor: "pointer", fontSize: 14, marginBottom: 20, padding: 0 }}>← Back to Home</button>
            
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div className="bebasFont" style={{ fontSize: 56, color: "#f4a400", letterSpacing: 4 }}>{selectedTeam}</div>
              <div style={{ color: "#667", fontSize: 14 }}>Squad Roster 2026</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
              {PLAYERS.filter(p => p.team === selectedTeam).map(p => (
                <div key={p.id} className="card" style={{ textAlign: "center", cursor: "pointer", transition: "all .2s", borderColor: ROLE_COLORS[p.role] + "55", position: "relative", background: (TEAM_COLORS[p.team] || "#0d1528") + "15" }} onMouseEnter={e => e.currentTarget.style.borderColor = ROLE_COLORS[p.role]} onMouseLeave={e => e.currentTarget.style.borderColor = ROLE_COLORS[p.role] + "55"}>
                  {p.nationality === "Overseas" && <div style={{ position: "absolute", top: 8, right: 8, fontSize: 20 }}>✈️</div>}
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
                    <PlayerPhoto name={p.name} photoUrl={p.photoUrl} size={80} roleColor={ROLE_COLORS[p.role] || "#f4a400"} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#667", marginBottom: 6 }}>{p.team}</div>
                  <div style={{ display: "flex", gap: 4, justifyContent: "center", flexWrap: "wrap" }}>
                    <span className="badge" style={{ background: ROLE_COLORS[p.role] + "22", color: ROLE_COLORS[p.role], fontSize: 10 }}>{p.role}</span>
                    <span className={`badge ${p.nationality === "Indian" ? "tag-in" : "tag-ov"}`} style={{ fontSize: 10 }}>{p.nationality}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── LANDING PAGE ── */}
      {!selectedTeam && !landingComplete && (
        <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#0a0f1e 0%,#0d1a35 60%,#0a0f1e 100%)" }}>
          {/* Hero Section */}
          <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 20px", textAlign: "center" }}>
            <div style={{ maxWidth: 700 }}>
              <div style={{ fontSize: 13, color: "#667", letterSpacing: 3, marginBottom: 20 }}>FANTASY CRICKET PLATFORM</div>
              <div className="bebasFont" style={{ fontSize: 72, color: "#fff", letterSpacing: 2, lineHeight: 1.2, marginBottom: 20 }}>
                Run your own <span style={{ color: "#f4a400" }}>IPL auction</span> with friends.
              </div>
              <div style={{ fontSize: 16, color: "#8899bb", marginBottom: 40, lineHeight: 1.6 }}>
                Create a room. Invite your friends. Bid on real IPL players. Compete all season.
              </div>
              <button 
                onClick={() => setLandingComplete(true)}
                className="btn-gold" 
                style={{ fontSize: 20, padding: "16px 48px", marginBottom: 40 }}>
                Enter the Auction
              </button>
              <div style={{ color: "#445", fontSize: 12 }}>Currently in beta</div>
            </div>
          </div>

          {/* How It Works Section */}
          <div style={{ background: "#0d1528", padding: "80px 20px" }}>
            <div style={{ maxWidth: 1000, margin: "0 auto" }}>
              <div style={{ textAlign: "center", marginBottom: 60 }}>
                <div className="bebasFont" style={{ fontSize: 32, color: "#f4a400", letterSpacing: 4 }}>HOW IT WORKS</div>
                <div style={{ width: 60, height: 3, background: "#f4a400", margin: "12px auto 0" }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 40 }}>
                {[
                  {
                    num: "01",
                    title: "Auction",
                    desc: "Bid on 247 real IPL players in a live auction room with your friends."
                  },
                  {
                    num: "02",
                    title: "Build",
                    desc: "Pick your format, then assemble your dream squad within the chosen budget."
                  },
                  {
                    num: "03",
                    title: "Compete",
                    desc: "Track your squad's fantasy performance on a live leaderboard all season."
                  }
                ].map((step, i) => (
                  <div key={i} className="card" style={{ textAlign: "left", borderTop: "3px solid #f4a400", paddingTop: 20 }}>
                    <div className="bebasFont" style={{ fontSize: 48, color: "#f4a400", lineHeight: 1, marginBottom: 8 }}>{step.num}</div>
                    <div className="bebasFont" style={{ fontSize: 24, color: "#fff", marginBottom: 12 }}>{step.title}</div>
                    <div style={{ fontSize: 14, color: "#8899bb", lineHeight: 1.6 }}>{step.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div style={{ background: "#0a0f1e", padding: "40px 20px", textAlign: "center", borderTop: "1px solid #1e2d4a" }}>
            <div className="bebasFont" style={{ fontSize: 30, color: "#f4a400", letterSpacing: 2, marginBottom: 4 }}>IPL AUCTION</div>
              <div style={{ color: "#667", fontSize: 13, marginBottom: 6 }}>Made by</div>
            <div className="bebasFont" style={{ color: "#f4a400", fontSize: 44, letterSpacing: 2, lineHeight: 1, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
              <span>Simply</span>
              <span>Sid</span>
            </div>
          </div>
        </div>
      )}

      {/* ── HOME ── */}
      {!selectedTeam && landingComplete && page === "home" && (
        <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#0a0f1e 0%,#0d1a35 60%,#0a0f1e 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div style={{ maxWidth: 500, width: "100%", textAlign: "center" }}>
            {/* Header */}
            <div style={{ marginBottom: 8 }}>
              <div style={{ fontSize: 72, lineHeight: 1 }}>🏏</div>
              <div className="bebasFont" style={{ fontSize: 56, color: "#f4a400", letterSpacing: 4, lineHeight: 1 }}>IPL AUCTION</div>
              <div className="bebasFont" style={{ fontSize: 28, color: "#378ADD", letterSpacing: 6 }}>LIVE 2026</div>
              <div style={{ color: "#667", fontSize: 13, marginTop: 6 }}>247 Players · {selectedRoomFormat.label} · 15s Timer · Real-time Multiplayer</div>
            </div>

            {/* Action buttons */}
            {!panel && (
              <div style={{ display: "flex", gap: 12, justifyContent: "center", margin: "28px 0" }}>
                <button className="btn-gold" onClick={() => setPanel("create")}>Create Room</button>
                <button className="btn-outline" onClick={() => setPanel("join")}>Join Room</button>
              </div>
            )}

            {/* Create panel */}
            {panel === "create" && (
              <div className="card" style={{ textAlign: "left", marginTop: 20 }}>
                <div className="bebasFont" style={{ fontSize: 22, color: "#f4a400", marginBottom: 14 }}>CREATE ROOM</div>
                <input className="input-field" value={createName} onChange={e => setCreateName(e.target.value)} placeholder="Your name" maxLength={20} />
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 12, color: "#8899bb", marginBottom: 6 }}>Auction Format</div>
                  <div style={{ display: "grid", gap: 8 }}>
                    {ROOM_FORMATS.map(format => (
                      <label key={format.key} style={{ display: "flex", alignItems: "center", gap: 8, border: selectedFormatKey === format.key ? "1px solid #f4a400" : "1px solid #1e2d4a", borderRadius: 6, padding: "8px 10px", cursor: "pointer", background: selectedFormatKey === format.key ? "rgba(244,164,0,.08)" : "transparent" }}>
                        <input type="radio" name="roomFormat" checked={selectedFormatKey === format.key} onChange={() => setSelectedFormatKey(format.key)} />
                        <span style={{ color: "#cdd", fontSize: 13 }}>{format.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  <button className="btn-gold" style={{ flex: 1, fontSize: 18 }} onClick={createRoom}>Create →</button>
                  <button className="btn-outline" style={{ fontSize: 16 }} onClick={() => setPanel(null)}>Back</button>
                </div>
                {error && <div style={{ color: "#e74c3c", fontSize: 13, marginTop: 8 }}>{error}</div>}
                <div style={{ fontSize: 12, color: "#445", marginTop: 10 }}>Friends join with the room code after creation.</div>
              </div>
            )}

            {/* Join panel */}
            {panel === "join" && (
              <div className="card" style={{ textAlign: "left", marginTop: 20 }}>
                <div className="bebasFont" style={{ fontSize: 22, color: "#f4a400", marginBottom: 14 }}>JOIN ROOM</div>
                <input className="input-field" value={joinName} onChange={e => setJoinName(e.target.value)} placeholder="Your name" maxLength={20} />
                <input className="input-field" value={joinCode} onChange={e => setJoinCode(e.target.value.toUpperCase())} placeholder="Room code (e.g. IPLX2Y)" maxLength={8} />
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="btn-gold" style={{ flex: 1, fontSize: 18 }} onClick={joinRoom}>Join →</button>
                  <button className="btn-outline" style={{ fontSize: 16 }} onClick={() => setPanel(null)}>Back</button>
                </div>
                {error && <div style={{ color: "#e74c3c", fontSize: 13, marginTop: 8 }}>{error}</div>}
              </div>
            )}

            {/* Teams strip */}
            <div style={{ marginTop: 32, display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {["CSK","MI","RCB","KKR","SRH","DC","LSG","RR","GT","PBKS"].map(t => (
                <button
                  key={t}
                  onClick={() => setSelectedTeam(t)}
                  style={{ background: "#111827", border: "1px solid #1e2d4a", padding: "3px 10px", borderRadius: 20, fontSize: 11, color: "#8899bb", cursor: "pointer", transition: "all .2s" }}
                  onMouseEnter={e => { e.target.style.background = "#1a2540"; e.target.style.borderColor = "#f4a400"; }}
                  onMouseLeave={e => { e.target.style.background = "#111827"; e.target.style.borderColor = "#1e2d4a"; }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── LOBBY ── */}
      {!selectedTeam && landingComplete && page === "lobby" && roomState && (
        <div style={{ minHeight: "100vh", padding: "30px 20px" }}>
          <div style={{ maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
            <div className="bebasFont" style={{ fontSize: 32, color: "#fff", letterSpacing: 2 }}>AUCTION LOBBY</div>
            <div style={{ color: "#667", fontSize: 13, marginBottom: 12 }}>Share this code with your friends</div>
            <div className="bebasFont" style={{ fontSize: 60, color: "#f4a400", letterSpacing: 8, marginBottom: 4 }}>{roomState.code}</div>
            <button onClick={copyCode} style={{ background: "transparent", border: "1px solid #1e2d4a", color: "#667", padding: "4px 14px", cursor: "pointer", borderRadius: 4, fontSize: 12, marginBottom: 24 }}>Copy Code</button>

            <div className="card" style={{ textAlign: "left", marginBottom: 16 }}>
              <div className="bebasFont" style={{ color: "#f4a400", fontSize: 18, marginBottom: 12 }}>PARTICIPANTS ({roomState.participants.length}/8)</div>
              {roomState.participants.map((p, i) => (
                <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < roomState.participants.length - 1 ? "1px solid #1a2540" : "none" }}>
                  <PlayerPhoto name={p.name} photoUrl={getPhoto(p.name)} size={36} roleColor={p.id === myId ? "#f4a400" : "#378ADD"} />
                  <span style={{ color: p.id === myId ? "#f4a400" : "#cdd", fontWeight: p.id === myId ? 700 : 400 }}>{p.name}{p.id === myId ? " (You)" : ""}</span>
                  {p.isHost && <span className="badge" style={{ background: "rgba(244,164,0,.2)", color: "#f4a400" }}>HOST</span>}
                  {p.isBot && <span className="badge" style={{ background: "#1a2540", color: "#667" }}>BOT</span>}
                </div>
              ))}
            </div>

            <div className="card" style={{ textAlign: "left", marginBottom: 20 }}>
              <div className="bebasFont" style={{ color: "#f4a400", fontSize: 18, marginBottom: 8 }}>RULES</div>
              {[
                `💰 ${fmtMoney(roomBudget)} budget each`,
                `👥 Build a squad of ${roomMaxSquad} players`,
                `🌏 Max ${roomMaxOverseas} overseas players`,
                "⏱ 15 seconds per player",
                "📈 Min bid increment: ₹20 Lakh",
                "🏆 Highest bid wins the player",
              ].map(r => (
                <div key={r} style={{ fontSize: 13, color: "#8899bb", padding: "3px 0" }}>{r}</div>
              ))}
            </div>

            {isHost ? (
              <button className="btn-gold" style={{ width: "100%", fontSize: 24 }} onClick={startAuction}>START AUCTION →</button>
            ) : (
              <div style={{ color: "#667", fontSize: 14, padding: 16 }}>⏳ Waiting for host to start...</div>
            )}
            <button onClick={resetAll} style={{ background: "transparent", border: "none", color: "#445", cursor: "pointer", fontSize: 13, marginTop: 12 }}>← Leave</button>
          </div>
        </div>
      )}

      {/* ── AUCTION ── */}
      {!selectedTeam && landingComplete && page === "auction" && roomState && currentPlayer && (
        <div style={{ padding: "16px", maxWidth: 940, margin: "0 auto" }}>
          {/* Top bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
            <div className="bebasFont" style={{ fontSize: 22, color: "#f4a400" }}>🏏 IPL AUCTION LIVE</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="badge badge-live">LIVE</span>
              <span style={{ fontSize: 12, color: "#667" }}>Player {(roomState.currentPlayerIndex || 0) + 1} / {roomState.totalPlayers || 247}</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 270px", gap: 14 }}>
            {/* Main card */}
            <div>
              <div className="card" style={{ textAlign: "center", borderColor: roleColor + "55", position: "relative", background: (TEAM_COLORS[currentPlayer.team] || "#0d1528") + "15" }}>
                {/* Glow border */}
                <div style={{ position: "absolute", inset: 0, borderRadius: 10, border: `2px solid ${roleColor}`, opacity: 0.4, pointerEvents: "none" }} />

                {/* Player photo */}
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
                  <PlayerPhoto name={currentPlayer.name} photoUrl={currentPlayer.photoUrl} size={120} roleColor={roleColor} pulse={true} />
                </div>

                <div className="bebasFont" style={{ fontSize: 34, color: "#fff", letterSpacing: 1 }}>{currentPlayer.name}</div>
                <div style={{ color: "#f4a400", fontSize: 12, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 6 }}>{currentPlayer.team} · IPL 2026</div>
                <div style={{ marginBottom: 10 }}>
                  <span className="badge" style={{ background: roleColor + "22", color: roleColor, marginRight: 6 }}>{currentPlayer.role}</span>
                  <span className={`badge ${currentPlayer.nationality === "Indian" ? "tag-in" : "tag-ov"}`}>{currentPlayer.nationality}</span>
                </div>
                <div style={{ fontSize: 11, color: "#667", marginBottom: 10 }}>Base Price: <span style={{ color: "#f4a400", fontWeight: 700 }}>{fmtMoney(currentPlayer.basePrice)}</span></div>

                <TimerRing val={timer} />

                {/* Current bid */}
                <div style={{ background: "#111827", borderRadius: 8, padding: "12px", margin: "12px 0" }}>
                  <div style={{ fontSize: 11, color: "#667", marginBottom: 4 }}>CURRENT BID</div>
                  <div className="bebasFont" style={{ fontSize: 40, color: "#f4a400", lineHeight: 1 }}>{fmtMoney(currentBid)}</div>
                  <div style={{ fontSize: 12, color: "#667", marginTop: 4 }}>
                    {currentBidderName ? `by ${currentBidderName}` : "No bids yet — base price"}
                  </div>
                </div>

                {/* Bid buttons */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 10 }}>
                  {[2000000, 5000000, 10000000, 20000000, 50000000, 100000000].map(inc => (
                    <button key={inc} className="bid-btn"
                      disabled={mySquad.length >= roomMaxSquad || (currentPlayer.nationality === 'Overseas' && !canBidOverseas)}
                      onClick={() => placeBid(inc)}>
                      +{fmtMoney(inc)}
                    </button>
                  ))}
                </div>

                {/* Custom bid */}
                <div style={{ display: "flex", gap: 8 }}>
                  <input value={customBid} onChange={e => setCustomBid(e.target.value)} type="number" min="0.2" step="0.2"
                    placeholder="Custom (Cr e.g. 15)" className="input-field" style={{ marginBottom: 0 }} onKeyDown={e => e.key === "Enter" && placeCustomBid()} />
                  <button onClick={placeCustomBid} style={{ background: "#f4a400", color: "#0a0f1e", border: "none", padding: "10px 16px", fontFamily: "'Bebas Neue', cursive", fontSize: 17, cursor: "pointer", borderRadius: 4, whiteSpace: "nowrap" }}>BID</button>
                </div>
                {bidError && <div style={{ color: "#e74c3c", fontSize: 12, marginTop: 6 }}>{bidError}</div>}

                {/* Budget */}
                <div style={{ marginTop: 14, marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: budgetWarning ? "#e74c3c" : "#667", marginBottom: 4 }}>
                    <span>YOUR BUDGET {budgetWarning ? "⚠" : ""}</span>
                    <span style={{ color: budgetWarning ? "#e74c3c" : "#f4a400", fontWeight: 700 }}>{fmtMoney(myBudget)}</span>
                  </div>
                  <div style={{ background: "#1e2d4a", borderRadius: 4, height: 6 }}>
                    <div style={{ background: budgetWarning ? "#e74c3c" : "#f4a400", height: 6, borderRadius: 4, width: budgetPercentage + "%", transition: "width .5s" }} />
                  </div>
                </div>

                {/* Auction Progress */}
                <div style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#667", marginBottom: 4 }}>
                    <span>AUCTION PROGRESS</span>
                    <span style={{ color: "#f4a400" }}>{playersAuctioned}/{totalPlayers}</span>
                  </div>
                  <div style={{ background: "#1e2d4a", borderRadius: 4, height: 6 }}>
                    <div style={{ background: "#378ADD", height: 6, borderRadius: 4, width: auctionProgress + "%", transition: "width .5s" }} />
                  </div>
                </div>

                {/* Pass Button */}
                {roomState.currentBidder === myId && (
                  <button onClick={passBid} style={{ background: "rgba(255,107,107,.15)", border: "1px solid #ff6b6b", color: "#ff6b6b", padding: "10px 16px", fontFamily: "'Bebas Neue', cursive", fontSize: 16, cursor: "pointer", borderRadius: 4, width: "100%", marginBottom: 10, transition: "all .2s" }}>
                    ✕ PASS / EXIT BID
                  </button>
                )}
              </div>

              {/* Feed */}
              <div style={{ marginTop: 12 }}>
                <div className="bebasFont" style={{ color: "#f4a400", fontSize: 16, marginBottom: 6 }}>BID FEED</div>
                <div className="card feed">
                  {(roomState.feed || []).map((f, i) => (
                    <div key={i} style={{ fontSize: 12, padding: "4px 0", borderBottom: "1px solid #1a2540", color: "#8899bb", animation: i === 0 ? "slideIn .3s ease" : "none" }}>{f}</div>
                  ))}
                  {!roomState.feed?.length && <div style={{ color: "#334", fontSize: 13 }}>No bids yet...</div>}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="card" style={{ marginBottom: 12 }}>
                <div className="bebasFont" style={{ color: "#f4a400", fontSize: 16, marginBottom: 10 }}>PARTICIPANTS</div>
                {(roomState.participants || []).map(p => (
                  <div key={p.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid #1a2540" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <PlayerPhoto name={p.name} photoUrl={getPhoto(p.name)} size={26} roleColor={p.id === roomState.currentBidder ? "#f4a400" : "#1e2d4a"} />
                      <span style={{ fontSize: 12, color: p.id === myId ? "#f4a400" : "#cdd" }}>{p.name}{p.id === myId ? " ★" : ""}</span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ color: "#f4a400", fontSize: 11, fontWeight: 700 }}>{fmtMoney(p.budget)}</div>
                      <div style={{ color: "#445", fontSize: 10 }}>{p.squad.length}/{roomMaxSquad}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card" style={{ marginBottom: 12 }}>
                <div className="bebasFont" style={{ color: "#f4a400", fontSize: 16, marginBottom: 8 }}>MY SQUAD ({mySquad.length}/{roomMaxSquad})</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 6, marginBottom: 10, fontSize: 11 }}>
                  <div style={{ background: "#111827", padding: "6px", borderRadius: 4, textAlign: "center" }}>
                    <div style={{ color: "#667" }}>Batters</div>
                    <div style={{ color: "#f4a400", fontWeight: 700, fontSize: 14 }}>{squadComposition["Batter"] || 0}</div>
                  </div>
                  <div style={{ background: "#111827", padding: "6px", borderRadius: 4, textAlign: "center" }}>
                    <div style={{ color: "#667" }}>Bowlers</div>
                    <div style={{ color: "#f4a400", fontWeight: 700, fontSize: 14 }}>{squadComposition["Bowler"] || 0}</div>
                  </div>
                  <div style={{ background: "#111827", padding: "6px", borderRadius: 4, textAlign: "center" }}>
                    <div style={{ color: "#667" }}>All-Rounders</div>
                    <div style={{ color: "#f4a400", fontWeight: 700, fontSize: 14 }}>{squadComposition["All-Rounder"] || 0}</div>
                  </div>
                  <div style={{ background: overseasCount >= roomMaxOverseas ? "#2a1a1a" : "#111827", padding: "6px", borderRadius: 4, textAlign: "center", border: overseasCount >= roomMaxOverseas ? "1px solid #e74c3c" : "none" }}>
                    <div style={{ color: overseasCount >= roomMaxOverseas ? "#e74c3c" : "#667" }}>Overseas</div>
                    <div style={{ color: overseasCount >= roomMaxOverseas ? "#e74c3c" : "#f4a400", fontWeight: 700, fontSize: 14 }}>{overseasCount}/{roomMaxOverseas}</div>
                  </div>
                </div>
                {Array.from({ length: roomMaxSquad }, (_, i) => {
                  const pl = mySquad[i];
                  return (
                    <div key={i} className="squad-slot">
                      <span style={{ width: 18, color: "#334", fontSize: 11 }}>{i + 1}</span>
                      {pl ? (
                        <>
                          <PlayerPhoto name={pl.name} photoUrl={pl.photoUrl} size={24} roleColor={ROLE_COLORS[pl.role] || "#f4a400"} />
                          <span style={{ flex: 1, color: "#cdd", fontSize: 11 }}>{pl.name}</span>
                          <span style={{ color: "#f4a400", fontSize: 10 }}>{fmtMoney(pl.pricePaid)}</span>
                        </>
                      ) : <span style={{ color: "#2a3550", fontStyle: "italic", fontSize: 11 }}>— empty —</span>}
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {isHost && <button className="bid-btn success" onClick={endAuction}>END AUCTION</button>}
              </div>
            </div>
          </div>

          {/* SOLD overlay */}
          {soldInfo && (
            <div className="sold-overlay">
              {showConfetti && <Confetti />}
              <div className="sold-box">
                <div className="bebasFont" style={{ fontSize: 90, color: soldInfo.unsold ? "#e74c3c" : "#f4a400", lineHeight: 1 }}>
                  {soldInfo.unsold ? "UNSOLD" : soldInfo.winner.id === myId ? "YOUR PICK!" : "SOLD!"}
                </div>
                <div style={{ margin: "12px 0", position: "relative", display: "inline-block", width: "100%" }}>
                  {soldInfo.player.nationality === "Overseas" && <div style={{ position: "absolute", top: -10, right: 20, fontSize: 32 }}>✈️</div>}
                  <PlayerPhoto name={soldInfo.player.name} photoUrl={soldInfo.player.photoUrl} size={100} roleColor={ROLE_COLORS[soldInfo.player.role] || "#f4a400"} />
                </div>
                <div style={{ fontSize: 22, color: "#fff" }}>{soldInfo.player.name}</div>
                {!soldInfo.unsold && (
                  <div style={{ fontSize: 16, color: "#8899bb", marginTop: 8 }}>
                    → {soldInfo.winner.name} for <span style={{ color: "#f4a400", fontWeight: 700 }}>{fmtMoney(soldInfo.amount)}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── RESULTS ── */}
      {!selectedTeam && landingComplete && page === "results" && roomState && (
        <div style={{ padding: "24px 16px", maxWidth: 900, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div className="bebasFont" style={{ fontSize: 56, color: "#f4a400" }}>AUCTION COMPLETE!</div>
            <div style={{ color: "#667", fontSize: 14 }}>Final squads and results</div>
          </div>
          {[...(roomState.participants || [])].sort((a, b) => b.squad.length - a.squad.length).map((p, rank) => (
            <div key={p.id} className="card" style={{ marginBottom: 16, borderColor: rank === 0 ? "#f4a400" : "#1e2d4a" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <PlayerPhoto name={p.name} photoUrl={getPhoto(p.name)} size={44} roleColor={rank === 0 ? "#f4a400" : "#378ADD"} />
                  <div>
                    <div className="bebasFont" style={{ fontSize: 24, color: rank === 0 ? "#f4a400" : "#fff" }}>
                      {rank === 0 ? "🏆 " : ""}{p.name}{p.id === myId ? " (You)" : ""}
                    </div>
                    <div style={{ fontSize: 12, color: "#667" }}>{p.squad.length}/{roomMaxSquad} players · {fmtMoney(roomBudget - p.budget)} spent</div>
                  </div>
                </div>
                <div className="bebasFont" style={{ color: "#f4a400", fontSize: 20 }}>{fmtMoney(p.budget)} left</div>
              </div>
              {p.squad.length > 0 ? (
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))", gap: 8 }}>
                  {p.squad.map(pl => (
                    <div key={pl.id} style={{ background: "#111827", borderRadius: 8, padding: "10px 6px", textAlign: "center", position: "relative" }}>
                      {pl.nationality === "Overseas" && <div style={{ position: "absolute", top: 2, right: 4, fontSize: 16 }}>✈️</div>}
                      <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                        <PlayerPhoto name={pl.name} photoUrl={pl.photoUrl} size={44} roleColor={ROLE_COLORS[pl.role] || "#f4a400"} />
                      </div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#fff" }}>{pl.name}</div>
                      <div style={{ fontSize: 10, color: "#667" }}>{pl.team} · {pl.role}</div>
                      <div style={{ fontSize: 11, color: "#f4a400", fontWeight: 700, marginTop: 2 }}>{fmtMoney(pl.pricePaid)}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{ color: "#334", fontSize: 13, padding: "8px 0" }}>No players bought</div>
              )}
            </div>
          ))}
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button className="btn-gold" onClick={resetAll}>NEW AUCTION</button>
          </div>
        </div>
      )}
    </>
  );
}
