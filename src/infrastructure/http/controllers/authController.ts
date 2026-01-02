import { Request, Response, NextFunction } from 'express';
import { RegisterUser } from '../../../domain/use-cases/auth/registerUser';
import { LoginUser } from '../../../domain/use-cases/auth/loginUser';

export class AuthController {
    constructor(
        private registerUser: RegisterUser,
        private loginUser: LoginUser
    ) { }

    register = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await this.registerUser.execute(req.body);
            // Remove password from response
            const { password, ...userWithoutPassword } = user;
            res.status(201).json(userWithoutPassword);
        } catch (error) {
            next(error);
        }
    };

    login = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { accessToken, user } = await this.loginUser.execute(req.body);
            res.status(200).json({ accessToken, user });
        } catch (error) {
            next(error);
        }
    };
}
