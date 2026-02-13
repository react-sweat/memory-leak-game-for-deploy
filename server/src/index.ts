import express, { Request, Response } from 'express';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';

const app = express();
const port = 3000;

let health = 100;

app.use(cors());
app.use(express.json());

const attackLimiter = rateLimit({
    windowMs: 8000,
    limit: 3,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: 'Too many attacks from this IP, please try again after 8 seconds',
});

const repairLimiter = rateLimit({
    windowMs: 5000,
    limit: 3,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: 'Too many repairs from this IP, please try again after 5 seconds',
});

const resetLimiter = rateLimit({
    windowMs: 10000,
    limit: 2,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: 'Too many resets from this IP, please try again after 10 seconds',
});

setInterval(() => {
    if (health > 0) {
        health = Math.max(0, health - 1);
    }
}, 2000);

app.get('/status', (req: Request, res: Response) => {
    res.json({ health, down: health <= 0 });
});

app.post('/repair', repairLimiter, (req: Request, res: Response) => {
    if (health <= 0) {
        res.status(400).json({ health, status: "DOWN" });
        return;
    }
    health = Math.min(100, health + 5);
    res.json({ health });
});

app.post('/attack', attackLimiter, (req: Request, res: Response) => {
    if (health <= 0) {
        res.status(400).json({ health, status: "DOWN" });
        return;
    }
    health = Math.max(0, health - 10);
    res.json({ health });
});

app.post('/reset', resetLimiter, (req: Request, res: Response) => {
    health = 100;
    res.json({ health, down: false });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
