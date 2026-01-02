import { Router } from 'express';
import { PrismaParentRepository } from '../../database/prismaParentRepository';
import { ListParents } from '../../../domain/use-cases/parents/listParents';
import { CreateParent } from '../../../domain/use-cases/parents/createParent';
import { ParentController } from '../controllers/parentController';
import { authenticate } from '../middleware/authMiddleware';
import { validate } from '../middleware/validationMiddleware';
import { createParentSchema } from '../../../domain/validations/parentValidation';

const parentRouter = Router();

// Dependency Injection
const parentRepository = new PrismaParentRepository();
const listParents = new ListParents(parentRepository);
const createParent = new CreateParent(parentRepository);
const parentController = new ParentController(listParents, createParent);

parentRouter.get(
    '/',
    authenticate,
    parentController.list
);

parentRouter.post(
    '/',
    authenticate,
    validate(createParentSchema),
    parentController.create
);

export { parentRouter };
