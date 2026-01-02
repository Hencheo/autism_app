"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createParentSchema = void 0;
const zod_1 = require("zod");
exports.createParentSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1),
        email: zod_1.z.string().email(),
        phone: zod_1.z.string().optional(),
        password: zod_1.z.string().min(8).optional(),
    }),
});
