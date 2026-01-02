import { PatientProfile, Prisma } from '@prisma/client';

export interface IPatientRepository {
    findByProfessionalId(professionalUserId: string): Promise<PatientProfile[]>;
    findByParentId(parentId: string): Promise<PatientProfile[]>;
    create(data: Prisma.PatientProfileUncheckedCreateInput): Promise<PatientProfile>;
    findById(id: string): Promise<PatientProfile | null>;
    linkToProfessional(patientId: string, professionalUserId: string): Promise<void>;
}
