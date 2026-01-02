"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPatientGameStats = void 0;
class GetPatientGameStats {
    constructor(gameProgressRepository) {
        this.gameProgressRepository = gameProgressRepository;
    }
    async execute(patientId) {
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
exports.GetPatientGameStats = GetPatientGameStats;
