import { Router } from 'express';
import { PrismaClinicalRecordRepository } from '../../database/prismaClinicalRecordRepository';
import { CreateClinicalRecord } from '../../../domain/use-cases/clinical-records/createClinicalRecord';
import { ListClinicalRecords } from '../../../domain/use-cases/clinical-records/listClinicalRecords';
import { ClinicalRecordController } from '../controllers/clinicalRecordController';
import { validate } from '../middleware/validationMiddleware';
import { createClinicalRecordSchema, listClinicalRecordsSchema } from '../../../domain/validations/clinicalRecordValidation';

import { authenticate } from '../middleware/authMiddleware';

const clinicalRecordRouter = Router();

// DI
const clinicalRecordRepository = new PrismaClinicalRecordRepository();
const createClinicalRecord = new CreateClinicalRecord(clinicalRecordRepository);
const listClinicalRecords = new ListClinicalRecords(clinicalRecordRepository);
const clinicalRecordController = new ClinicalRecordController(createClinicalRecord, listClinicalRecords);

clinicalRecordRouter.post(
    '/',
    authenticate,
    validate(createClinicalRecordSchema),
    clinicalRecordController.create
);

clinicalRecordRouter.get(
    '/',
    authenticate,
    validate(listClinicalRecordsSchema),
    clinicalRecordController.list
);

export { clinicalRecordRouter };
