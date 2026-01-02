import { Router } from 'express';
import { PrismaGameProgressRepository } from '../../database/prismaGameProgressRepository';
import { LogGameProgress } from '../../../domain/use-cases/game-progress/logGameProgress';
import { GetPatientGameStats } from '../../../domain/use-cases/game-progress/getPatientGameStats';
import { GameProgressController } from '../controllers/gameProgressController';
import { validate } from '../middleware/validationMiddleware';
import { gameProgressSchema } from '../../../domain/validations/gameProgressValidation';
import { authenticate } from '../middleware/authMiddleware';

const gameProgressRouter = Router();

// DI
const gameProgressRepository = new PrismaGameProgressRepository();
const logGameProgress = new LogGameProgress(gameProgressRepository);
const getPatientGameStats = new GetPatientGameStats(gameProgressRepository);
const gameProgressController = new GameProgressController(logGameProgress, getPatientGameStats);

// Old Route
gameProgressRouter.post(
    '/',
    authenticate,
    validate(gameProgressSchema),
    gameProgressController.log
);

export { gameProgressRouter };
