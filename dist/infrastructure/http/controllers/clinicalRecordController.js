"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClinicalRecordController = void 0;
class ClinicalRecordController {
    constructor(createClinicalRecord, listClinicalRecords) {
        this.createClinicalRecord = createClinicalRecord;
        this.listClinicalRecords = listClinicalRecords;
        this.create = async (req, res, next) => {
            try {
                // @ts-ignore - req.user é populado pelo authMiddleware
                const userId = req.user?.id;
                // Se professionalId não for fornecido ou for placeholder, usar ID do token
                let professionalId = req.body.professionalId;
                if (!professionalId || !this.isValidUUID(professionalId)) {
                    professionalId = userId;
                }
                const record = await this.createClinicalRecord.execute({
                    ...req.body,
                    professionalId
                });
                res.status(201).json(record);
            }
            catch (error) {
                next(error);
            }
        };
        this.list = async (req, res, next) => {
            try {
                const { patientId } = req.query;
                const records = await this.listClinicalRecords.execute(String(patientId));
                res.status(200).json(records);
            }
            catch (error) {
                next(error);
            }
        };
    }
    isValidUUID(str) {
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        return uuidRegex.test(str);
    }
}
exports.ClinicalRecordController = ClinicalRecordController;
