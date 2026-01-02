import { ClinicalRecord, Prisma } from '@prisma/client';

export interface IClinicalRecordRepository {
    create(data: Prisma.ClinicalRecordUncheckedCreateInput): Promise<ClinicalRecord>;
    findByPatientId(patientId: string): Promise<ClinicalRecord[]>;
}
