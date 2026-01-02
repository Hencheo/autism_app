import { GameSession } from '@prisma/client';
import { IGameProgressRepository } from '../../repositories/gameProgressRepository';

interface LogGameProgressRequest {
    patientId: string;
    gameId: string;
    score: number;
    durationSeconds: number;
}

export class LogGameProgress {
    constructor(private gameProgressRepository: IGameProgressRepository) { }

    async execute(request: LogGameProgressRequest): Promise<GameSession> {
        return this.gameProgressRepository.save(request);
    }
}
