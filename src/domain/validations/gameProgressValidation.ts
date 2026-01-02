import { z } from 'zod';

export const gameProgressSchema = z.object({
    body: z.object({
        patientId: z.string().uuid(),
        gameId: z.string(),
        score: z.number().int(),
        durationSeconds: z.number().int(),
    }),
});
