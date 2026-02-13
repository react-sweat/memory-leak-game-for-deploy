import express, { type Request, type Response } from 'express'
import http from 'http'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { Server } from 'socket.io'

// --- Types for Socket.io events ---
interface ServerToClientEvents {
  hpUpdate: (hp: number) => void
  crashed: () => void
}

interface ClientToServerEvents {
  // Currently no client-to-server events, but defined for future extension
}

const app = express()
const server = http.createServer(app)

const io = new Server<ClientToServerEvents, ServerToClientEvents>(server, {
  cors: {
    origin: '*', // Allow all origins for local network battle; tighten in production
  },
})

// --- Global HP state ---
let serverHP: number = 100
let leakInterval: NodeJS.Timeout | null = null
let crashed = false

// --- Middleware ---
app.use(
  cors({
    origin: '*',
  }),
)
app.use(express.json())

// --- Rate limiter for /attack (tune this during the battle) ---
const attackLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20, // Max attacks per IP per minute
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many attacks, defense system engaged. Try again later.',
  },
})

// --- Helper functions ---
const broadcastHP = () => {
  io.emit('hpUpdate', serverHP)
}

const emitCrashIfNeeded = () => {
  if (!crashed && serverHP <= 0) {
    crashed = true
    serverHP = 0
    if (leakInterval) {
      clearInterval(leakInterval)
      leakInterval = null
    }
    io.emit('hpUpdate', serverHP)
    io.emit('crashed')
    // eslint-disable-next-line no-console
    console.log('SERVER CRASHED')
  }
}

const startLeak = () => {
  if (leakInterval !== null) return

  leakInterval = setInterval(() => {
    if (crashed) {
      if (leakInterval) {
        clearInterval(leakInterval)
        leakInterval = null
      }
      return
    }

    // Decrease by 1% of max HP (i.e., 1 point) every second
    serverHP = Math.max(0, serverHP - 1)
    broadcastHP()
    emitCrashIfNeeded()
  }, 1000)
}

// Start the leak as soon as the server boots
startLeak()

// --- API Endpoints ---
app.post('/repair', (_req: Request, res: Response) => {
  if (crashed) {
    return res.status(400).json({ error: 'System is down. Cannot repair.' })
  }

  serverHP = Math.min(100, serverHP + 5)
  broadcastHP()
  return res.json({ hp: serverHP })
})

app.post('/attack', attackLimiter, (_req: Request, res: Response) => {
  if (crashed) {
    return res
      .status(400)
      .json({ error: 'Target system already down. No effect.' })
  }

  serverHP = Math.max(0, serverHP - 10)
  broadcastHP()
  emitCrashIfNeeded()

  return res.json({ hp: serverHP })
})

// Optional: small status endpoint for debugging
app.get('/status', (_req: Request, res: Response) => {
  return res.json({ hp: serverHP, crashed })
})

// --- Socket.io wiring ---
io.on('connection', (socket) => {
  // Send the current HP immediately to any new client
  socket.emit('hpUpdate', serverHP)

  // eslint-disable-next-line no-console
  console.log('Client connected', socket.id)

  socket.on('disconnect', () => {
    // eslint-disable-next-line no-console
    console.log('Client disconnected', socket.id)
  })
})

const PORT = process.env.PORT ?? 4000

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Memory Leak Defense server listening on port ${PORT}`)
})


