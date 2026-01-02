import { z } from 'zod';

export const createParentSchema = z.object({
    body: z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        password: z.string().min(8).optional(),
    }),
});
