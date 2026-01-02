import { ClinicalRecord } from '@prisma/client';
import { IClinicalRecordRepository } from '../../repositories/clinicalRecordRepository';

interface CreateClinicalRecordRequest {
    patientId: string;
    professionalId: string;
    title: string;
    content: string;
    date?: string;
}

export class CreateClinicalRecord {
    constructor(private clinicalRecordRepository: IClinicalRecordRepository) { }

    async execute({ patientId, professionalId, title, content, date }: CreateClinicalRecordRequest): Promise<ClinicalRecord> {
        // In a real HIPAA app, 'content' should be encrypted here before saving.
        // For this MVP, we save as plain text but architecture allows injection of EncryptionService.

        return this.clinicalRecordRepository.create({
            patientId,
            professionalId,
            title,
            content,
            date: date ? new Date(date) : new Date(),
        });
    }
}
