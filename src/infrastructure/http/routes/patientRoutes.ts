import { Router } from 'express';
import { PrismaPatientRepository } from '../../database/prismaPatientRepository';
import { PrismaGameProgressRepository } from '../../database/prismaGameProgressRepository';
import { ListPatients } from '../../../domain/use-cases/patients/listPatients';
import { CreatePatient } from '../../../domain/use-cases/patients/createPatient';
import { GetPatientGameStats } from '../../../domain/use-cases/game-progress/getPatientGameStats';
import { PatientController } from '../controllers/patientController';
import { authenticate } from '../middleware/authMiddleware';
import { validate } from '../middleware/validationMiddleware';
import { createPatientSchema } from '../../../domain/validations/patientValidation';

const patientRouter = Router();

// DI
const patientRepository = new PrismaPatientRepository();
const listPatients = new ListPatients(patientRepository);
const createPatient = new CreatePatient(patientRepository);

const gameProgressRepository = new PrismaGameProgressRepository();
const getPatientGameStats = new GetPatientGameStats(gameProgressRepository);

const patientController = new PatientController(listPatients, createPatient, getPatientGameStats);

patientRouter.get(
    '/',
    authenticate,
    patientController.list
);

patientRouter.post(
    '/',
    authenticate,
    validate(createPatientSchema),
    patientController.create
);

// Rotas estáticas ANTES de rotas com parâmetros dinâmicos
patientRouter.get(
    '/by-parent',
    authenticate,
    patientController.listByParent
);

patientRouter.get(
    '/:id/stats',
    authenticate,
    patientController.getStats
);

export { patientRouter };

