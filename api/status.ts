import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getHealth, isDown } from './_state';

export default function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    return res.status(200).json({ health: getHealth(), down: isDown() });
}
