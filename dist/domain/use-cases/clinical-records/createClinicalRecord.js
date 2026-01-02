"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateClinicalRecord = void 0;
class CreateClinicalRecord {
    constructor(clinicalRecordRepository) {
        this.clinicalRecordRepository = clinicalRecordRepository;
    }
    async execute({ patientId, professionalId, title, content, date }) {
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
exports.CreateClinicalRecord = CreateClinicalRecord;
