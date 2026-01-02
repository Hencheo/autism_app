import { z } from 'zod';

export const createPatientSchema = z.object({
    body: z.object({
        name: z.string().min(1),
        dateOfBirth: z.string().datetime().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)), // helper allow ISO or YYYY-MM-DD
        diagnosisDetails: z.string().optional(),
        parentId: z.string().uuid().optional(),
    }),
});
