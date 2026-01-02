import { PatientProfile } from '@prisma/client';
import { IPatientRepository } from '../../repositories/patientRepository';

interface CreatePatientRequest {
    name: string;
    dateOfBirth: string;
    diagnosisDetails?: string;
    parentId: string; // The parent ID (profile ID), or we might derive it differently.
    // But usually a parent creates it or a doctor creates it linked to a parent?
    // Spec says: "POST /patients Payload: { ... parentId? }".
    // If created by Parent, parentId is implied from token or explicitly passed.
    // If created by Professional, need to link?
    // Let's assume simplest: pass parentId from Frontend or Token.
    creatorUserId: string; // To determine logic B1
    creatorRole: string;
}

export class CreatePatient {
    constructor(private patientRepository: IPatientRepository) { }

    async execute({ name, dateOfBirth, diagnosisDetails, parentId, creatorUserId, creatorRole }: CreatePatientRequest): Promise<PatientProfile> {
        // 1. Create Patient
        // If creator is PARENT, they likely don't pass 'parentId' but we find their profile ID.
        // But spec allows 'parentId?' in payload.
        // For MVP, simplistic approach:
        // If ParentId is provided, use it. If not, and Creator is Parent, look it up (skipped to keep simple, assuming provided or handled by controller).

        const patient = await this.patientRepository.create({
            name,
            dateOfBirth: new Date(dateOfBirth),
            diagnosisDetails,
            parentId: parentId // This must be a CLI/UUID string of an existing ParentProfile
        });

        // 2. Logic B1: If Professional, link it.
        if (creatorRole === 'PROFESSIONAL') {
            await this.patientRepository.linkToProfessional(patient.id, creatorUserId);
        }

        return patient;
    }
}
