import { PrismaClient, PatientProfile, Prisma } from '@prisma/client';
import { IPatientRepository } from '../../domain/repositories/patientRepository';

const prisma = new PrismaClient();

export class PrismaPatientRepository implements IPatientRepository {
    async findByProfessionalId(professionalUserId: string): Promise<PatientProfile[]> {
        const professional = await prisma.professionalProfile.findUnique({
            where: { userId: professionalUserId },
            include: { patients: true }
        });

        return professional?.patients || [];
    }

    async findByParentId(parentId: string): Promise<PatientProfile[]> {
        return prisma.patientProfile.findMany({
            where: { parentId }
        });
    }

    async create(data: Prisma.PatientProfileUncheckedCreateInput): Promise<PatientProfile> {
        return prisma.patientProfile.create({
            data
        });
    }

    async findById(id: string): Promise<PatientProfile | null> {
        return prisma.patientProfile.findUnique({
            where: { id }
        });
    }

    async linkToProfessional(patientId: string, professionalUserId: string): Promise<void> {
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
