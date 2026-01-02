"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaParentRepository = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class PrismaParentRepository {
    async findAll() {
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
        return parents;
    }
    async findById(id) {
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
        return parent;
    }
    async findByEmail(email) {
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
        };
    }
    async create(data) {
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
            ...user.parentProfile,
            user: {
                name: user.name,
                email: user.email
            }
        };
    }
}
exports.PrismaParentRepository = PrismaParentRepository;
