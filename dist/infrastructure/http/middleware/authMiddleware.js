"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errorMiddleware_1 = require("./errorMiddleware");
const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        throw new errorMiddleware_1.AppError('Token not provided', 401);
    }
    const [, token] = authHeader.split(' ');
    if (!token) {
        throw new errorMiddleware_1.AppError('Token malformed', 401);
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        // Attach user info to request
        // @ts-ignore - we would extend Request type in a real app
        req.user = { id: decoded.id, role: decoded.role };
        return next();
    }
    catch (err) {
        throw new errorMiddleware_1.AppError('Invalid token', 401);
    }
};
exports.authenticate = authenticate;
