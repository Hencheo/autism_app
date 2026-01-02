"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegisterUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const errorMiddleware_1 = require("../../../infrastructure/http/middleware/errorMiddleware");
class RegisterUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute({ email, password, name, role }) {
        const userExists = await this.userRepository.findByEmail(email);
        if (userExists) {
            throw new errorMiddleware_1.AppError('User already exists', 400);
        }
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        const user = await this.userRepository.create({
            email,
            password: hashedPassword,
            name,
            role,
            // Create empty profile based on role (could be expanded)
            professionalProfile: role === 'PROFESSIONAL' ? { create: { licenseNumber: '', specialization: '' } } : undefined,
            parentProfile: role === 'PARENT' ? { create: {} } : undefined,
        });
        return user;
    }
}
exports.RegisterUser = RegisterUser;
