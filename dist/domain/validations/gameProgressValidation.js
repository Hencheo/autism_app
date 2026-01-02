"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gameProgressSchema = void 0;
const zod_1 = require("zod");
exports.gameProgressSchema = zod_1.z.object({
    body: zod_1.z.object({
        patientId: zod_1.z.string().uuid(),
        gameId: zod_1.z.string(),
        score: zod_1.z.number().int(),
        durationSeconds: zod_1.z.number().int(),
    }),
});
