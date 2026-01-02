"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errorMiddleware_1 = require("../../../infrastructure/http/middleware/errorMiddleware");
class LoginUser {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }
    async execute({ email, password }) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new errorMiddleware_1.AppError('Invalid credentials', 401);
        }
        const passwordMatch = await bcrypt_1.default.compare(password, user.password);
        if (!passwordMatch) {
            throw new errorMiddleware_1.AppError('Invalid credentials', 401);
        }
        const secret = process.env.JWT_SECRET || 'default_secret';
        const accessToken = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, secret, {
            expiresIn: '1h',
        });
        // Cast user to any to access included profiles (since Repo interface returns User)
        const userWithProfiles = user;
        let profileId = undefined;
        if (user.role === 'PROFESSIONAL')
            profileId = userWithProfiles.professionalProfile?.id;
        if (user.role === 'PARENT')
            profileId = userWithProfiles.parentProfile?.id;
        if (user.role === 'PATIENT')
            profileId = userWithProfiles.patientProfile?.id;
        return {
            accessToken,
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                profileId // Added field
            }
        };
    }
}
exports.LoginUser = LoginUser;
