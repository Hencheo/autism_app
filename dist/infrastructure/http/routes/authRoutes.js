"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const prismaUserRepository_1 = require("../../database/prismaUserRepository");
const registerUser_1 = require("../../../domain/use-cases/auth/registerUser");
const loginUser_1 = require("../../../domain/use-cases/auth/loginUser");
const authController_1 = require("../controllers/authController");
const validationMiddleware_1 = require("../middleware/validationMiddleware");
const authValidation_1 = require("../../../domain/validations/authValidation");
const authRouter = (0, express_1.Router)();
exports.authRouter = authRouter;
// Dependency Injection
const userRepository = new prismaUserRepository_1.PrismaUserRepository();
const registerUser = new registerUser_1.RegisterUser(userRepository);
const loginUser = new loginUser_1.LoginUser(userRepository);
const authController = new authController_1.AuthController(registerUser, loginUser);
authRouter.post('/register', (0, validationMiddleware_1.validate)(authValidation_1.registerUserSchema), authController.register);
authRouter.post('/login', (0, validationMiddleware_1.validate)(authValidation_1.loginUserSchema), authController.login);
