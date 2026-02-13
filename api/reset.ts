import type { VercelRequest, VercelResponse } from '@vercel/node';
import { setHealth } from './_state';

export default function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    setHealth(100);
    return res.status(200).json({ health: 100, down: false });
}
