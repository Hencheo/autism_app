import { Router } from 'express';
import { PrismaUserRepository } from '../../database/prismaUserRepository';
import { RegisterUser } from '../../../domain/use-cases/auth/registerUser';
import { LoginUser } from '../../../domain/use-cases/auth/loginUser';
import { AuthController } from '../controllers/authController';
import { validate } from '../middleware/validationMiddleware';
import { registerUserSchema, loginUserSchema } from '../../../domain/validations/authValidation';

const authRouter = Router();

// Dependency Injection
const userRepository = new PrismaUserRepository();
const registerUser = new RegisterUser(userRepository);
const loginUser = new LoginUser(userRepository);
const authController = new AuthController(registerUser, loginUser);

authRouter.post(
    '/register',
    validate(registerUserSchema),
    authController.register
);

authRouter.post(
    '/login',
    validate(loginUserSchema),
    authController.login
);

export { authRouter };
