import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getHealth, setHealth, isDown } from './_state';

export default function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    if (isDown()) {
        return res.status(400).json({ health: getHealth(), status: "DOWN" });
    }

    setHealth(Math.min(100, getHealth() + 5));
    return res.status(200).json({ health: getHealth() });
}
