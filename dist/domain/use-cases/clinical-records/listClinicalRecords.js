"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListClinicalRecords = void 0;
class ListClinicalRecords {
    constructor(clinicalRecordRepository) {
        this.clinicalRecordRepository = clinicalRecordRepository;
    }
    async execute(patientId) {
        return this.clinicalRecordRepository.findByPatientId(patientId);
    }
}
exports.ListClinicalRecords = ListClinicalRecords;
