"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gameProgressRouter = void 0;
const express_1 = require("express");
const prismaGameProgressRepository_1 = require("../../database/prismaGameProgressRepository");
const logGameProgress_1 = require("../../../domain/use-cases/game-progress/logGameProgress");
const getPatientGameStats_1 = require("../../../domain/use-cases/game-progress/getPatientGameStats");
const gameProgressController_1 = require("../controllers/gameProgressController");
const validationMiddleware_1 = require("../middleware/validationMiddleware");
const gameProgressValidation_1 = require("../../../domain/validations/gameProgressValidation");
const authMiddleware_1 = require("../middleware/authMiddleware");
const gameProgressRouter = (0, express_1.Router)();
exports.gameProgressRouter = gameProgressRouter;
// DI
const gameProgressRepository = new prismaGameProgressRepository_1.PrismaGameProgressRepository();
const logGameProgress = new logGameProgress_1.LogGameProgress(gameProgressRepository);
const getPatientGameStats = new getPatientGameStats_1.GetPatientGameStats(gameProgressRepository);
const gameProgressController = new gameProgressController_1.GameProgressController(logGameProgress, getPatientGameStats);
// Old Route
gameProgressRouter.post('/', authMiddleware_1.authenticate, (0, validationMiddleware_1.validate)(gameProgressValidation_1.gameProgressSchema), gameProgressController.log);
