import { PrismaClient, User, Prisma } from '@prisma/client';
import { IUserRepository } from '../../domain/repositories/userRepository';

const prisma = new PrismaClient();

export class PrismaUserRepository implements IUserRepository {
    async findByEmail(email: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { email },
            include: {
                professionalProfile: true,
                parentProfile: true,
                patientProfile: true
            }
        });
    }

    async create(data: Prisma.UserCreateInput): Promise<User> {
        return prisma.user.create({
            data,
        });
    }
}
