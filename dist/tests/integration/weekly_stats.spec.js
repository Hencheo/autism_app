"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../../main/app");
describe('Integration: Weekly Stats', () => {
    let proToken;
    let patientId;
    let parentToken;
    let parentProfileId;
    beforeAll(async () => {
        const proEmail = `dr.stats.${Date.now()}@test.com`;
        const parentEmail = `parent.stats.${Date.now()}@test.com`;
        // 1. Register and Login Pro
        await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/register').send({
            email: proEmail, password: 'password123', name: 'Dr. Stats', role: 'PROFESSIONAL'
        });
        const proLogin = await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/login').send({ email: proEmail, password: 'password123' });
        proToken = proLogin.body.accessToken;
        // 2. Register and Login Parent
        await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/register').send({
            email: parentEmail, password: 'password123', name: 'Parent Stats', role: 'PARENT'
        });
        const parentLogin = await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/login').send({ email: parentEmail, password: 'password123' });
        parentToken = parentLogin.body.accessToken;
        parentProfileId = parentLogin.body.user.profileId;
        // 3. Create Patient
        const patientRes = await (0, supertest_1.default)(app_1.app)
            .post('/api/v1/patients')
            .set('Authorization', `Bearer ${proToken}`)
            .send({
            name: 'Stats Child',
            dateOfBirth: '2015-05-05',
            parentId: parentProfileId
        });
        patientId = patientRes.body.id;
    });
    it('should return weekly stats with real data', async () => {
        // Save a game session for today
        await (0, supertest_1.default)(app_1.app)
            .post('/api/v1/game-sessions')
            .set('Authorization', `Bearer ${parentToken}`)
            .send({
            patientId,
            gameId: 'test-game',
            score: 85,
            durationSeconds: 300
        });
        const res = await (0, supertest_1.default)(app_1.app)
            .get(`/api/v1/patients/${patientId}/stats`)
            .set('Authorization', `Bearer ${proToken}`);
        expect(res.status).toBe(200);
        expect(res.body.weeklyStats).toBeDefined();
        expect(res.body.weeklyStats.length).toBe(7);
        // The last element (index 6) should be 85 (today)
        expect(res.body.weeklyStats[6]).toBe(85);
    });
});
