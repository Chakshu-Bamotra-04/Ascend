# Ascend — Fitness RPG SaaS

A production-ready fitness RPG web app inspired by Solo Leveling. Level up by completing quests and workouts.

## Stack
- **Client:** React 18 (JS) + Vite + Tailwind CSS + React Router + Axios + Framer Motion + Recharts + Lucide
- **Server:** Node.js + Express + MongoDB (Mongoose) + JWT + bcrypt

## Structure
```
/client   → React frontend (Vite)
/server   → Express backend (REST API)
```

## Quick Start

### 1. Server
```bash
cd server
cp .env.example .env   
npm install
npm run seed           
npm run dev            
```

### 2. Client
```bash
cd client
cp .env.example .env   
npm install
npm run dev            
```

## Environment Variables

**server/.env**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ascend
JWT_SECRET=replace-me-with-a-long-random-string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

**client/.env**
```
VITE_API_URL=http://localhost:5000/api
```

## API Routes
- `POST /api/auth/register` · `POST /api/auth/login` · `POST /api/auth/forgot-password`
- `GET/PUT /api/users/me`
- `GET /api/quests` · `POST /api/quests` · `POST /api/quests/:id/complete`
- `GET /api/workouts`
- `GET /api/achievements`
- `GET /api/leaderboard`

## License
MIT
