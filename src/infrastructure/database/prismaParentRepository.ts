import { PrismaClient } from '@prisma/client';
import { IParentRepository, ParentWithUser } from '../../domain/repositories/parentRepository';

const prisma = new PrismaClient();

export class PrismaParentRepository implements IParentRepository {
    async findAll(): Promise<ParentWithUser[]> {
        const parents = await prisma.parentProfile.findMany({
            include: {
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                }
            }
        });

        return parents as ParentWithUser[];
    }

    async findById(id: string): Promise<ParentWithUser | null> {
        const parent = await prisma.parentProfile.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                }
            }
        });

        return parent as ParentWithUser | null;
    }

    async findByEmail(email: string): Promise<ParentWithUser | null> {
        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                parentProfile: true
            }
        });

        if (!user || !user.parentProfile) {
            return null;
        }

        return {
            ...user.parentProfile,
            user: {
                name: user.name,
                email: user.email
            }
        } as ParentWithUser;
    }

    async create(data: {
        name: string;
        email: string;
        password: string;
        phone?: string;
    }): Promise<ParentWithUser> {
        const user = await prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: data.password,
                role: 'PARENT',
                parentProfile: {
                    create: {
                        phone: data.phone
                    }
                }
            },
            include: {
                parentProfile: true
            }
        });

        return {
            ...user.parentProfile!,
            user: {
                name: user.name,
                email: user.email
            }
        } as ParentWithUser;
    }
}
