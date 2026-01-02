"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateParent = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const errorMiddleware_1 = require("../../../infrastructure/http/middleware/errorMiddleware");
class CreateParent {
    constructor(parentRepository) {
        this.parentRepository = parentRepository;
    }
    async execute({ name, email, phone, password }) {
        // Verificar se email já existe
        const existingParent = await this.parentRepository.findByEmail(email);
        if (existingParent) {
            throw new errorMiddleware_1.AppError('Email already registered', 400);
        }
        // Se não fornecer senha, gerar uma senha padrão
        const finalPassword = password || '12345678';
        const hashedPassword = await bcrypt_1.default.hash(finalPassword, 10);
        const parent = await this.parentRepository.create({
            name,
            email,
            password: hashedPassword,
            phone
        });
        return parent;
    }
}
exports.CreateParent = CreateParent;
