import { PatientProfile } from '@prisma/client';
import { IPatientRepository } from '../../repositories/patientRepository';

export class ListPatients {
    constructor(private patientRepository: IPatientRepository) { }

    async execute(professionalUserId: string): Promise<PatientProfile[]> {
        return this.patientRepository.findByProfessionalId(professionalUserId);
    }
}
