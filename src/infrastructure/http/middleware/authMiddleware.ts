import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from './errorMiddleware';

interface TokenPayload {
    id: string;
    role: string;
    iat: number;
    exp: number;
}

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        throw new AppError('Token not provided', 401);
    }

    const [, token] = authHeader.split(' ');

    if (!token) {
        throw new AppError('Token malformed', 401);
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;

        // Attach user info to request
        // @ts-ignore - we would extend Request type in a real app
        req.user = { id: decoded.id, role: decoded.role };

        return next();
    } catch (err) {
        throw new AppError('Invalid token', 401);
    }
};
