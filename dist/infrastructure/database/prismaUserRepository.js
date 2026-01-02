"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaUserRepository = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class PrismaUserRepository {
    async findByEmail(email) {
        return prisma.user.findUnique({
            where: { email },
            include: {
                professionalProfile: true,
                parentProfile: true,
                patientProfile: true
            }
        });
    }
    async create(data) {
        return prisma.user.create({
            data,
        });
    }
}
exports.PrismaUserRepository = PrismaUserRepository;
