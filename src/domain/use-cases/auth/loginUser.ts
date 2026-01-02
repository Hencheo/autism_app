import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { IUserRepository } from '../../repositories/userRepository';
import { AppError } from '../../../infrastructure/http/middleware/errorMiddleware';

interface LoginUserRequest {
    email: string;
    password: string;
}

interface LoginUserResponse {
    accessToken: string;
    user: {
        id: string;
        email: string;
        name: string;
        role: string;
        profileId?: string;
    };
}

export class LoginUser {
    constructor(private userRepository: IUserRepository) { }

    async execute({ email, password }: LoginUserRequest): Promise<LoginUserResponse> {
        const user = await this.userRepository.findByEmail(email);

        if (!user) {
            throw new AppError('Invalid credentials', 401);
        }

        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            throw new AppError('Invalid credentials', 401);
        }

        const secret = process.env.JWT_SECRET || 'default_secret';
        const accessToken = jwt.sign({ id: user.id, role: user.role }, secret, {
            expiresIn: '1h',
        });

        // Cast user to any to access included profiles (since Repo interface returns User)
        const userWithProfiles = user as any;
        let profileId = undefined;

        if (user.role === 'PROFESSIONAL') profileId = userWithProfiles.professionalProfile?.id;
        if (user.role === 'PARENT') profileId = userWithProfiles.parentProfile?.id;
        if (user.role === 'PATIENT') profileId = userWithProfiles.patientProfile?.id;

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
