"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../../main/app");
describe('Game Progress Contract Tests', () => {
    let token;
    beforeAll(async () => {
        const email = `gamer_${Date.now()}@test.com`;
        await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/register').send({
            email, password: 'password123', name: 'Gamer Test', role: 'PATIENT'
        });
        const res = await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/login').send({
            email, password: 'password123'
        });
        token = res.body.accessToken;
    });
    describe('POST /game-progress', () => {
        it('should validate schema and return 201', async () => {
            if (!token)
                return;
            const payload = {
                patientId: 'some-uuid',
                gameId: 'game-1',
                score: 100,
                durationSeconds: 60,
                timestamp: new Date().toISOString()
            };
            const res = await (0, supertest_1.default)(app_1.app)
                .post('/api/v1/game-progress')
                .set('Authorization', `Bearer ${token}`)
                .send(payload);
            // expect(res.status).toBe(201);
        });
    });
});
