# 🚀 Deploying Memory Leak Crisis to Vercel

This project deploys as a **single Vercel project** — the React frontend is served as static files and the Express backend runs as **Vercel Serverless Functions**.

---

## Prerequisites

- A [Vercel account](https://vercel.com/signup) (free tier works)
- Your code pushed to a **GitHub**, **GitLab**, or **Bitbucket** repository
- [Node.js](https://nodejs.org/) 18+ installed locally

---

## Option A: Deploy via Vercel Dashboard (Recommended)

### 1. Push your code to GitHub

```bash
git add .
git commit -m "Prepare for Vercel deployment"
git push origin main
```

### 2. Import the project on Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **"Import Git Repository"**
3. Select your `memory-leak-game` repository
4. Vercel auto-detects the **Vite** framework — no changes needed
5. Click **"Deploy"**

### 3. That's it!

Vercel will:
- **Build the frontend** using `npm run build` (Vite → `dist/`)
- **Deploy the API** from the `/api/` folder as serverless functions
- Serve everything on a single domain (e.g., `https://memory-leak-game.vercel.app`)

---

## Option B: Deploy via Vercel CLI

### 1. Install the Vercel CLI

```bash
npm install -g vercel
```

### 2. Login to Vercel

```bash
vercel login
```

### 3. Deploy from the project root

```bash
cd memory-leak-game
vercel
```

Follow the prompts:
- **Set up and deploy?** → `Y`
- **Which scope?** → Select your account
- **Link to existing project?** → `N` (first time)
- **Project name?** → `memory-leak-game` (or any name you want)
- **Directory?** → `./` (current directory)

### 4. Deploy to production

```bash
vercel --prod
```

---

## How It Works

| Component | Technology | Location |
|-----------|-----------|----------|
| **Frontend** | Vite + React | `/src/` → built to `/dist/` |
| **Backend API** | Vercel Serverless Functions | `/api/*.ts` |
| **Config** | Vercel | `vercel.json` |

### API Endpoints (auto-deployed from `/api/`)

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/status` | GET | Get current health and status |
| `/api/repair` | POST | Repair system (+5% health) |
| `/api/attack` | POST | Attack system (-10% health) |
| `/api/reset` | POST | Reset system to 100% health |

---

## Local Development

To test the full stack locally with Vercel:

```bash
npx vercel dev
```

This runs both the frontend dev server and the serverless functions locally.

Alternatively, you can still use the original setup:

```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend (original Express server)
cd server && npm run dev
```

> **Note:** When using the original Express server locally, the frontend expects the API at `localhost:3000`. You'll need to temporarily change `API_URL` in `App.tsx` back to `` `http://${window.location.hostname}:3000` `` for local Express development.

---

## ⚠️ Important Notes

### Serverless State Limitation
Vercel serverless functions are **stateless** — the `health` variable is stored in memory and will reset when the function cold-starts or scales. This means:
- The game works within a single warm session
- After inactivity (~5-15 min), the state may reset
- Multiple concurrent users may see inconsistent state

**For persistent state**, consider adding [Vercel KV (Redis)](https://vercel.com/docs/storage/vercel-kv) or [Upstash Redis](https://upstash.com/) — both have free tiers.

### Environment Variables
No environment variables are needed for the basic deployment. If you add a database later, set your connection strings in **Vercel Dashboard → Settings → Environment Variables**.
