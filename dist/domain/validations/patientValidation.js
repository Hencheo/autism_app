"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPatientSchema = void 0;
const zod_1 = require("zod");
exports.createPatientSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1),
        dateOfBirth: zod_1.z.string().datetime().or(zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/)), // helper allow ISO or YYYY-MM-DD
        diagnosisDetails: zod_1.z.string().optional(),
        parentId: zod_1.z.string().uuid().optional(),
    }),
});
