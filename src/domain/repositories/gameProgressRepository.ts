import { GameSession, Prisma } from '@prisma/client';

export interface IGameProgressRepository {
    save(data: Prisma.GameSessionUncheckedCreateInput): Promise<GameSession>;
    getStatsByPatientId(patientId: string): Promise<{ totalSessions: number; totalPlayTime: number; averageScore: number }>;
    getWeeklyStatsByPatientId(patientId: string): Promise<number[]>;
}
