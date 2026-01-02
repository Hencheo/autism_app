import { z } from 'zod';

export const createClinicalRecordSchema = z.object({
    body: z.object({
        patientId: z.string().uuid(),
        professionalId: z.string().optional(), // Controller vai validar e substituir se não for UUID válido
        title: z.string().min(1),
        content: z.string().min(1),
        date: z.string().datetime().optional(),
    }),
});

export const listClinicalRecordsSchema = z.object({
    query: z.object({
        patientId: z.string().uuid(),
    }),
});
