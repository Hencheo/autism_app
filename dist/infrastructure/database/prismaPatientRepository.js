"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaPatientRepository = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class PrismaPatientRepository {
    async findByProfessionalId(professionalUserId) {
        const professional = await prisma.professionalProfile.findUnique({
            where: { userId: professionalUserId },
            include: { patients: true }
        });
        return professional?.patients || [];
    }
    async findByParentId(parentId) {
        return prisma.patientProfile.findMany({
            where: { parentId }
        });
    }
    async create(data) {
        return prisma.patientProfile.create({
            data
        });
    }
    async findById(id) {
        return prisma.patientProfile.findUnique({
            where: { id }
        });
    }
    async linkToProfessional(patientId, professionalUserId) {
        // First find the professional profile ID from the user ID
        const professional = await prisma.professionalProfile.findUnique({
            where: { userId: professionalUserId }
        });
        if (professional) {
            await prisma.professionalProfile.update({
                where: { id: professional.id },
                data: {
                    patients: {
                        connect: { id: patientId }
                    }
                }
            });
        }
    }
}
exports.PrismaPatientRepository = PrismaPatientRepository;
