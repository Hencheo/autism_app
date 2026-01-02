import { PrismaClient, GameSession, Prisma } from '@prisma/client';
import { IGameProgressRepository } from '../../domain/repositories/gameProgressRepository';

const prisma = new PrismaClient();

export class PrismaGameProgressRepository implements IGameProgressRepository {
    async save(data: Prisma.GameSessionUncheckedCreateInput): Promise<GameSession> {
        return prisma.gameSession.create({
            data,
        });
    }

    async getStatsByPatientId(patientId: string): Promise<{ totalSessions: number; totalPlayTime: number; averageScore: number }> {
        const aggregate = await prisma.gameSession.aggregate({
            where: { patientId },
            _count: { id: true },
            _sum: { durationSeconds: true },
            _avg: { score: true }
        });

        return {
            totalSessions: aggregate._count.id,
            totalPlayTime: aggregate._sum.durationSeconds || 0,
            averageScore: aggregate._avg.score || 0
        };
    }

    async getWeeklyStatsByPatientId(patientId: string): Promise<number[]> {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        const sessions = await prisma.gameSession.findMany({
            where: {
                patientId,
                timestamp: {
                    gte: sevenDaysAgo
                }
            },
            orderBy: {
                timestamp: 'asc'
            }
        });

        // Initialize last 7 days with 0
        const stats = new Array(7).fill(0);
        const counts = new Array(7).fill(0);

        const now = new Date();
        now.setHours(0, 0, 0, 0);

        sessions.forEach(session => {
            const sessionDate = new Date(session.timestamp);
            sessionDate.setHours(0, 0, 0, 0);

            const diffTime = Math.abs(now.getTime() - sessionDate.getTime());
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

            const dayIndex = 6 - diffDays;

            if (dayIndex >= 0 && dayIndex < 7) {
                stats[dayIndex] += session.score;
                counts[dayIndex] += 1;
            }
        });

        return stats.map((total, idx) => counts[idx] > 0 ? Math.round(total / counts[idx]) : 0);
    }
}
