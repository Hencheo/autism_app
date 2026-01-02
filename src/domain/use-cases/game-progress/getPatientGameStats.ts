import { IGameProgressRepository } from '../../repositories/gameProgressRepository';

interface GameStatsResponse {
    totalSessions: number;
    totalPlayTime: number;
    averageScore: number;
    weeklyStats: number[];
}

export class GetPatientGameStats {
    constructor(private gameProgressRepository: IGameProgressRepository) { }

    async execute(patientId: string): Promise<GameStatsResponse> {
        const [stats, weeklyStats] = await Promise.all([
            this.gameProgressRepository.getStatsByPatientId(patientId),
            this.gameProgressRepository.getWeeklyStatsByPatientId(patientId)
        ]);

        return {
            ...stats,
            weeklyStats
        };
    }
}
