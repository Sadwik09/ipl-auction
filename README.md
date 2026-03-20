# 🏏 IPL Auction Live 2026

[![GitHub](https://img.shields.io/badge/GitHub-Sadwik09%2Fipl--auction-blue)](https://github.com/Sadwik09/ipl-auction)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://react.dev/)

A **real-time multiplayer fantasy cricket auction platform** where you and your friends can bid on all **247 IPL 2026 players** with a ₹100 Crore budget each. Features live bidding with a 15-second timer, room-based gameplay, squad management, and a competitive leaderboard.

## 🎯 Features

- ✅ **Real-Time Multiplayer Auction** – Create rooms, invite friends via unique room codes
- ✅ **247 IPL 2026 Players** – All licensed players with role, nationality, and base price
- ✅ **Live Bidding Mechanics** – 15-second timer, min ₹20L increments, budget tracking
- ✅ **Squad Management** – Build 11-player squads with overseas player limits
- ✅ **Player Images** – Drag-and-drop image upload for team players
- ✅ **Leaderboard & Results** – Track squads, spending, and final rankings
- ✅ **Demo Mode** – Practice with bots without needing a server
- ✅ **Responsive UI** – Dark theme with real-time animations
- ✅ **Socket.IO Backend** – Fast, scalable WebSocket bidding

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite 5 |
| **Real-Time** | Socket.IO Client 4.7 |
| **Styling** | CSS-in-JS (Inline Styles) |
| **Backend** | Node.js + Express 4 |
| **WebSocket Server** | Socket.IO 4.7 |
| **Database** | In-Memory (can be extended to MongoDB/PostgreSQL) |

---

## 📁 Project Structure

```
ipl-auction/
├── package.json                    # Root workspace config
├── README.md                       # This file
│
├── server/                         # Node.js + Socket.IO Backend
│   ├── index.js                    # Main server (rooms, bidding, timers)
│   ├── players.js                  # 247 IPL players data + helpers
│   ├── package.json
│   └── node_modules/
│
└── client/                         # React + Vite Frontend
    ├── index.html                  # HTML entry point
    ├── vite.config.js              # Vite configuration
    ├── package.json
    ├── public/
    │   └── players/                # Player images (9 team folders)
    │       ├── csk/                # CSK players
    │       ├── mi/                 # MI players
    │       ├── rcb/                # RCB players
    │       └── ...                 # 6 more teams
    │
    ├── src/
    │   ├── App.jsx                 # Full single-page app (all routes)
    │   ├── main.jsx                # React entry point
    │   └── data/
    │       └── players.js          # Player data sync with backend
    │
    └── node_modules/
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** 9+
- **Git** (for cloning)

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Sadwik09/ipl-auction.git
cd ipl-auction
```

### 2️⃣ Install Dependencies

```bash
# Install both server and client dependencies
npm run install:all

# Or manually:
cd server && npm install
cd ../client && npm install
cd ..
```

### 3️⃣ Start the Server

```bash
npm run dev:server
# Server runs at http://localhost:4000
```

### 4️⃣ Start the Client (in a new terminal)

```bash
npm run dev:client
# Frontend runs at http://localhost:3000 (or next available port)
```

### 5️⃣ Open in Browser

Navigate to `http://localhost:3000` and start your auction! 🎉

---

## 📖 Usage Guide

### Creating an Auction

1. **Click "Create Room"** on the home page
2. **Enter your name** and **select format**:
   - 🏆 **Mega**: ₹200Cr, 20 players, 7 overseas
   - 🎯 **Classic**: ₹100Cr, 11 players, 4 overseas
3. **Share the room code** with friends

### Joining an Auction

1. **Click "Join Room"**
2. **Enter your name** and the **room code** (shared by host)
3. **Wait in lobby** for host to start

### During Auction

- **Place Bids**: Use preset amounts or enter custom bids (min increment: ₹20L)
- **Track Budget**: Real-time budget bar shows remaining funds
- **Squad Status**: View your squad composition by role
- **Leaderboard**: See live spending and player acquisition
- **Timer**: 15-second countdown per player (auto-resolve when expired)

### Demo Mode

- **Click "Try Demo"** to practice with AI bots
- No server needed, no sign-up required
- 4 bot players compete alongside you

---

## 🎮 Game Rules

| Rule | Details |
|------|---------|
| **Budget** | ₹100Cr–₹200Cr (format-dependent) |
| **Squad Size** | 11–20 players (format-dependent) |
| **Overseas Limit** | 4–7 players (format-dependent) |
| **Base Price** | ₹20L per player |
| **Min Increment** | ₹20L |
| **Bid Timer** | 15 seconds per player |
| **Win Condition** | Highest bidder gets player; buy best squad within budget |

---

## 🔧 Available Scripts

### Root Level

```bash
npm run install:all      # Install all dependencies
npm run dev:server       # Start backend dev server (with nodemon)
npm run dev:client       # Start frontend dev server (with Vite)
npm start:server         # Start backend production (node, no watch)
```

### Server (`cd server`)

```bash
npm start                # Run production server on port 4000
npm run dev              # Run dev server with auto-reload (nodemon)
```

### Client (`cd client`)

```bash
npm run dev              # Start Vite dev server (port 3000+)
npm run build            # Build for production to dist/
npm run preview          # Preview production build locally
```

---

## 🏛️ Architecture

### Real-Time Bidding Flow

```
Client (Browser)
    ↓
    emit: "bid:place" { amount }
    ↓
Server (Socket.IO)
    ↓
    Validate bid (budget, squad, overseas)
    ↓
    Broadcast: "bid:updated" to room
    ↓
Client (All Players)
    ↓
    Update UI in real-time
```

### Room Lifecycle

```
1. Host creates room → Room opened, awaits players
2. Players join → Room roster updated
3. Host starts auction → Shuffle players, emit "auction:started"
4. Live bidding → Timer countdown, resolve bids
5. All players sold → Emit "auction:end", show results
```

---

## 📊 Player Data

All 247 IPL 2026 players are pre-loaded with:
- **Name** – Full player name
- **Team** – CSK, MI, RCB, KKR, SRH, DC, LSG, RR, GT, PBKS
- **Role** – Batter, Bowler, All-Rounder, Wicketkeeper
- **Nationality** – Indian or Overseas
- **Base Price** – ₹20L standard

Player images can be added via drag-and-drop in the web UI.

---

## 🌐 Deployment

### Deploy Backend (Heroku, Railway, Render)

```bash
# Push to Heroku
heroku create ipl-auction-server
git push heroku main
```

### Deploy Frontend (Vercel, Netlify)

```bash
# Build production
cd client && npm run build

# Deploy dist/ folder
# Option 1: Vercel: vercel --prod
# Option 2: Netlify: netlify deploy --prod --dir dist
```

### Environment Variables

Create `.env` in `server/` and `client/`:

**Server (.env)**
```
PORT=4000
NODE_ENV=production
```

**Client (.env)**
```
VITE_SERVER_URL=https://your-backend.com
```

---

## 🤝 Contributing

Contributions are welcome! Follow these steps:

1. **Fork** the repository
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m "Add amazing feature"`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Setup

```bash
git clone https://github.com/YOUR-USERNAME/ipl-auction.git
cd ipl-auction
npm run install:all
npm run dev:server &
npm run dev:client
```

---

## 📝 License

This project is licensed under the **MIT License** – see [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Sadwik Sid**
- GitHub: [@Sadwik09](https://github.com/Sadwik09)
- Repository: [ipl-auction](https://github.com/Sadwik09/ipl-auction)

---

## 🐛 Bug Reports & Feature Requests

Found an issue? Have an idea? Open an [Issue](https://github.com/Sadwik09/ipl-auction/issues) or [Discussion](https://github.com/Sadwik09/ipl-auction/discussions).

---

## 📞 Support

For questions, reach out via:
- GitHub Issues
- GitHub Discussions
- Direct message on GitHub

---

## 🎉 Acknowledgments

- **IPL Players Data** – 2026 IPL squad information
- **Socket.IO** – Real-time communication
- **React & Vite** – Modern frontend stack
- **Express.js** – Backend framework

---

**Happy Auctioning! 🏏⚡**

For development with auto-reload:
```bash
npm run dev
```

### Step 2 — Start the Client

```bash
cd client
npm install
npm run dev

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


Built with ❤️ for IPL 2026 — enjoy the auction!
