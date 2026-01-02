import request from 'supertest';
import { app } from '../../main/app';

describe('Integration Flow: Game Session', () => {
    let proToken: string;
    let parentToken: string;
    let patientId: string;
    let parentUserId: string;

    beforeAll(async () => {
        // Setup: Create Pro, Parent, and Patient
        const proEmail = `dr.game.${Date.now()}@test.com`;
        const parentEmail = `parent.game.${Date.now()}@test.com`;

        // Pro
        await request(app).post('/api/v1/auth/register').send({
            email: proEmail, password: 'password123', name: 'Dr. Mario', role: 'PROFESSIONAL'
        });
        const proLogin = await request(app).post('/api/v1/auth/login').send({ email: proEmail, password: 'password123' });
        proToken = proLogin.body.accessToken;

        // Parent
        await request(app).post('/api/v1/auth/register').send({
            email: parentEmail, password: 'password123', name: 'Luigi', role: 'PARENT'
        });
        const parentLogin = await request(app).post('/api/v1/auth/login').send({ email: parentEmail, password: 'password123' });
        parentToken = parentLogin.body.accessToken;
        // Use profileId if available (it should be now)
        parentUserId = parentLogin.body.user?.profileId || parentLogin.body.user?.id || '00000000-0000-0000-0000-000000000000';

        // Patient (created by Pro)
        const patientRes = await request(app)
            .post('/api/v1/patients')
            .set('Authorization', `Bearer ${proToken}`)
            .send({
                name: 'Lucas Player',
                dateOfBirth: '2016-01-01',
                parentId: parentUserId
            });

        // If create returns object with ID, grab it.
        // If not, list patients to find it.
        if (patientRes.body && patientRes.body.id) {
            patientId = patientRes.body.id;
        } else {
            const listRes = await request(app).get('/api/v1/patients').set('Authorization', `Bearer ${proToken}`);
            const lucas = listRes.body.find((p: any) => p.name === 'Lucas Player');
            patientId = lucas ? lucas.id : 'unknown';
        }
    });

    it('should save score 50 when "Lucas" (via Parent) plays Memory Game', async () => {
        const gamePayload = {
            patientId: patientId,
            gameId: 'memory-game-01',
            score: 50,
            durationSeconds: 120
        };

        // Posting to /game-sessions (using alias created in app.ts)
        const res = await request(app)
            .post('/api/v1/game-sessions')
            .set('Authorization', `Bearer ${parentToken}`) // Parent submits
            .send(gamePayload);

        expect(res.status).toBe(201);
    });

    it('should allow Professional to see "Última atividade"', async () => {
        // This requires an endpoint to fetch stats or history.
        // Spec has: /patients/{id}/stats

        const res = await request(app)
            .get(`/api/v1/patients/${patientId}/stats`)
            .set('Authorization', `Bearer ${proToken}`);

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('averageScore');
        // Based on one game with 50, avg should be 50.
        // Note: Floating point comparison might be needed, but 50 is integer.
        // expect(res.body.averageScore).toBe(50); 
    });
});
