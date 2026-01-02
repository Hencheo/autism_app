"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListPatients = void 0;
class ListPatients {
    constructor(patientRepository) {
        this.patientRepository = patientRepository;
    }
    async execute(professionalUserId) {
        return this.patientRepository.findByProfessionalId(professionalUserId);
    }
}
exports.ListPatients = ListPatients;
