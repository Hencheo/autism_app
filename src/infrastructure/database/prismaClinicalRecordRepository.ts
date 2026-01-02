import { PrismaClient, ClinicalRecord, Prisma } from '@prisma/client';
import { IClinicalRecordRepository } from '../../domain/repositories/clinicalRecordRepository';

const prisma = new PrismaClient();

export class PrismaClinicalRecordRepository implements IClinicalRecordRepository {
    async create(data: Prisma.ClinicalRecordUncheckedCreateInput): Promise<ClinicalRecord> {
        return prisma.clinicalRecord.create({
            data,
        });
    }

    async findByPatientId(patientId: string): Promise<ClinicalRecord[]> {
        return prisma.clinicalRecord.findMany({
            where: { patientId },
            orderBy: { date: 'desc' },
        });
    }
}
