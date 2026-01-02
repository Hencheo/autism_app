import { Request, Response, NextFunction } from 'express';
import { LogGameProgress } from '../../../domain/use-cases/game-progress/logGameProgress';
import { GetPatientGameStats } from '../../../domain/use-cases/game-progress/getPatientGameStats';

export class GameProgressController {
    constructor(
        private logGameProgress: LogGameProgress,
        private getPatientGameStats: GetPatientGameStats
    ) { }

    log = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const progress = await this.logGameProgress.execute(req.body);
            res.status(201).json(progress);
        } catch (error) {
            next(error);
        }
    };

    getStats = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { id } = req.params;
            const stats = await this.getPatientGameStats.execute(id);
            res.status(200).json(stats);
        } catch (error) {
            next(error);
        }
    };
}
