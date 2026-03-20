# 🏏 IPL Auction Live 2026

Real-time multiplayer IPL 2026 fantasy auction for you and friends.
247 players · ₹100 Crore budget each · 15-second bidding timer · Live room codes

---

## 📁 Project Structure

```
ipl-auction/
├── server/           ← Node.js + Socket.IO backend
│   ├── index.js      ← Main server file
│   ├── players.js    ← All 247 IPL 2026 players
│   └── package.json
│
└── client/           ← React + Vite frontend
    ├── src/
    │   ├── App.jsx         ← Full app (all pages)
    │   ├── main.jsx        ← Entry point
    │   └── data/
    │       └── players.js  ← Player data + helpers
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Quick Setup (Local)

### Step 1 — Start the Server

```bash
cd server
npm install
npm start
# Server runs on http://localhost:4000
```

For development with auto-reload:
```bash
npm run dev
```

### Step 2 — Start the Client

```bash
cd client
npm install
npm run dev
# App runs on http://localhost:3000
```

Open `http://localhost:3000` in your browser.

---

## 🎮 How to Play

### Create a Room
1. Enter your name → click **Create Room**
2. Share the 6-character room code (e.g. `IPLX4Y`) with friends
3. Friends go to the site → click **Join Room** → enter code + their name
4. Once everyone joins, the host clicks **START AUCTION**

### Auction Rules
- Each person starts with **₹100 Crore**
- Players are auctioned one at a time in random order
- Timer starts at **15 seconds** — resets every time someone bids
- **Minimum increment**: ₹20 Lakh
- When timer hits 0, player goes to highest bidder
- If no bids when timer expires → **UNSOLD**
- You need **11 players** to complete your squad
- You **can't bid** if your squad is full or you're out of budget

### Bid Buttons
- **+₹20L** / **+₹50L** / **+₹1Cr** / **+₹5Cr** / **+₹10Cr** / **+₹20Cr**
- Or type any custom amount in Crores (e.g. `15` = ₹15 Crore)

---

## 🌐 Deploy to Production (Friends on different networks)

### Deploy Server to Railway (free)

1. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Upload/push the `server/` folder
3. Railway auto-detects Node.js and runs `npm start`
4. Copy the Railway URL (e.g. `https://ipl-auction.railway.app`)

### Deploy Client to Vercel (free)

1. Go to [vercel.com](https://vercel.com) → New Project → Import `client/` folder
2. Create a file `client/.env.local`:
   ```
   VITE_SERVER_URL=https://your-server.railway.app
   ```
3. Deploy — Vercel gives you a URL to share with friends

---

## 📱 Mobile Support

The app is responsive. Friends can join from their phones — just share the Vercel URL + room code.

---

## 🏏 IPL 2026 Players

All **247 players** across 10 teams:

| Team | Players |
|------|---------|
| CSK - Chennai Super Kings | 25 players |
| MI - Mumbai Indians | 24 players |
| RCB - Royal Challengers Bengaluru | 24 players |
| KKR - Kolkata Knight Riders | 24 players |
| SRH - Sunrisers Hyderabad | 24 players |
| DC - Delhi Capitals | 25 players |
| LSG - Lucknow Super Giants | 25 players |
| RR - Rajasthan Royals | 25 players |
| GT - Gujarat Titans | 25 players |
| PBKS - Punjab Kings | 25 players |

### Player Photos
- **Star players** (Kohli, Rohit, Dhoni, Bumrah etc.) → Real Wikipedia photos
- **All other players** → Unique auto-generated avatars via DiceBear (based on player name as seed — always consistent)
- Automatic fallback if any image fails to load

---

## ⚙️ Configuration

| File | What to change |
|------|----------------|
| `client/.env.local` | `VITE_SERVER_URL` → your server URL |
| `server/index.js` | `BUDGET` (default ₹100Cr), `TIMER_MAX` (default 15s) |
| `server/players.js` | Player list if you want to customize |

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | Plain CSS-in-JS (no dependencies) |
| Real-time | Socket.IO 4.x |
| Backend | Node.js + Express |
| Fonts | Bebas Neue + Rajdhani (Google Fonts) |
| Avatars | DiceBear API (free, no key needed) |

---

## 🐛 Troubleshooting

**"Room not found" on join**
→ Make sure the server is running on port 4000

**Bids not updating in real time**
→ Check that `VITE_SERVER_URL` in `.env.local` points to the correct server

**Photos not loading**
→ Wikipedia images sometimes block — DiceBear fallback will auto-activate

**Friends can't connect**
→ You need to deploy the server to Railway/Render so it's publicly accessible. `localhost:4000` is only visible on your own machine.

---

Built with ❤️ for IPL 2026 — enjoy the auction!
