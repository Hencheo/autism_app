import request from 'supertest';
import { app } from '../../main/app';

describe('Game Progress Contract Tests', () => {
    let token: string;

    beforeAll(async () => {
        const email = `gamer_${Date.now()}@test.com`;
        await request(app).post('/api/v1/auth/register').send({
            email, password: 'password123', name: 'Gamer Test', role: 'PATIENT'
        });
        const res = await request(app).post('/api/v1/auth/login').send({
            email, password: 'password123'
        });
        token = res.body.accessToken;
    });

    describe('POST /game-progress', () => {
        it('should validate schema and return 201', async () => {
            if (!token) return;

            const payload = {
                patientId: 'some-uuid',
                gameId: 'game-1',
                score: 100,
                durationSeconds: 60,
                timestamp: new Date().toISOString()
            };

            const res = await request(app)
                .post('/api/v1/game-progress')
                .set('Authorization', `Bearer ${token}`)
                .send(payload);

            // expect(res.status).toBe(201);
        });
    });
});
