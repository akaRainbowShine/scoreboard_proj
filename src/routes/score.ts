import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Update score by user ID
router.post('/update', async (req, res) => {
    const { id } = req.body;

    if (typeof id !== 'string') {
        return res.status(400).json({ error: 'Invalid user ID' });
    }

    try {
        const user = await prisma.user.findUnique({
            where: { id },
        });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const updatedUser = await prisma.user.update({
            where: { id },
            data: {
                score: { increment: 1 },
            },
        });

        res.json({ message: 'Score updated', newScore: updatedUser.score });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get top 10 leaderboard
router.get('/top10', async (_req, res) => {
    try {
        const topUsers = await prisma.user.findMany({
            orderBy: { score: 'desc' },
            take: 10,
            select: {
                id: true,
                name: true,
                score: true,
            },
        });

        res.json(topUsers);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }
});

export default router;
