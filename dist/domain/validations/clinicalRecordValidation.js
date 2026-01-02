"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listClinicalRecordsSchema = exports.createClinicalRecordSchema = void 0;
const zod_1 = require("zod");
exports.createClinicalRecordSchema = zod_1.z.object({
    body: zod_1.z.object({
        patientId: zod_1.z.string().uuid(),
        professionalId: zod_1.z.string().optional(), // Controller vai validar e substituir se não for UUID válido
        title: zod_1.z.string().min(1),
        content: zod_1.z.string().min(1),
        date: zod_1.z.string().datetime().optional(),
    }),
});
exports.listClinicalRecordsSchema = zod_1.z.object({
    query: zod_1.z.object({
        patientId: zod_1.z.string().uuid(),
    }),
});
