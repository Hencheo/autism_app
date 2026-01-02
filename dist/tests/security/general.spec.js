"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../../main/app");
describe('Security Tests', () => {
    it('should have Helmet headers enabled (X-DNS-Prefetch-Control)', async () => {
        const res = await (0, supertest_1.default)(app_1.app).get('/health'); // or any endpoint
        expect(res.headers['x-dns-prefetch-control']).toBeDefined();
    });
    it('should not expose X-Powered-By header', async () => {
        const res = await (0, supertest_1.default)(app_1.app).get('/health');
        expect(res.headers['x-powered-by']).toBeUndefined();
    });
    it('should return 404 for unknown routes (Standard handling)', async () => {
        const res = await (0, supertest_1.default)(app_1.app).get('/api/v1/unknown-route-123');
        expect(res.status).toBe(404);
    });
    // Rate limiting test would require hammering the API, might make tests slow. 
    // Just verifying existence of rate limit headers if implemented, or manually configuring it.
    // For now, basic headers check.
});
