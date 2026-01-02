import { ClinicalRecord } from '@prisma/client';
import { IClinicalRecordRepository } from '../../repositories/clinicalRecordRepository';

export class ListClinicalRecords {
    constructor(private clinicalRecordRepository: IClinicalRecordRepository) { }

    async execute(patientId: string): Promise<ClinicalRecord[]> {
        return this.clinicalRecordRepository.findByPatientId(patientId);
    }
}
