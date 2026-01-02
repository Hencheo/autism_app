"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaClinicalRecordRepository = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
class PrismaClinicalRecordRepository {
    async create(data) {
        return prisma.clinicalRecord.create({
            data,
        });
    }
    async findByPatientId(patientId) {
        return prisma.clinicalRecord.findMany({
            where: { patientId },
            orderBy: { date: 'desc' },
        });
    }
}
exports.PrismaClinicalRecordRepository = PrismaClinicalRecordRepository;
