"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePatient = void 0;
class CreatePatient {
    constructor(patientRepository) {
        this.patientRepository = patientRepository;
    }
    async execute({ name, dateOfBirth, diagnosisDetails, parentId, creatorUserId, creatorRole }) {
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
exports.CreatePatient = CreatePatient;
