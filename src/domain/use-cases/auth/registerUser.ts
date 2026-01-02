import bcrypt from 'bcrypt';
import { User, UserRole } from '@prisma/client';
import { IUserRepository } from '../../repositories/userRepository';
import { AppError } from '../../../infrastructure/http/middleware/errorMiddleware';

interface RegisterUserRequest {
    email: string;
    password: string;
    name: string;
    role: UserRole;
}

export class RegisterUser {
    constructor(private userRepository: IUserRepository) { }

    async execute({ email, password, name, role }: RegisterUserRequest): Promise<User> {
        const userExists = await this.userRepository.findByEmail(email);

        if (userExists) {
            throw new AppError('User already exists', 400);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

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
