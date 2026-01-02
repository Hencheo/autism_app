"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patientRouter = void 0;
const express_1 = require("express");
const prismaPatientRepository_1 = require("../../database/prismaPatientRepository");
const prismaGameProgressRepository_1 = require("../../database/prismaGameProgressRepository");
const listPatients_1 = require("../../../domain/use-cases/patients/listPatients");
const createPatient_1 = require("../../../domain/use-cases/patients/createPatient");
const getPatientGameStats_1 = require("../../../domain/use-cases/game-progress/getPatientGameStats");
const patientController_1 = require("../controllers/patientController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const validationMiddleware_1 = require("../middleware/validationMiddleware");
const patientValidation_1 = require("../../../domain/validations/patientValidation");
const patientRouter = (0, express_1.Router)();
exports.patientRouter = patientRouter;
// DI
const patientRepository = new prismaPatientRepository_1.PrismaPatientRepository();
const listPatients = new listPatients_1.ListPatients(patientRepository);
const createPatient = new createPatient_1.CreatePatient(patientRepository);
const gameProgressRepository = new prismaGameProgressRepository_1.PrismaGameProgressRepository();
const getPatientGameStats = new getPatientGameStats_1.GetPatientGameStats(gameProgressRepository);
const patientController = new patientController_1.PatientController(listPatients, createPatient, getPatientGameStats);
patientRouter.get('/', authMiddleware_1.authenticate, patientController.list);
patientRouter.post('/', authMiddleware_1.authenticate, (0, validationMiddleware_1.validate)(patientValidation_1.createPatientSchema), patientController.create);
// Rotas estáticas ANTES de rotas com parâmetros dinâmicos
patientRouter.get('/by-parent', authMiddleware_1.authenticate, patientController.listByParent);
patientRouter.get('/:id/stats', authMiddleware_1.authenticate, patientController.getStats);
