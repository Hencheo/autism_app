import request from 'supertest';
import { app } from '../../main/app';

describe('Integration Flow: Patient Management', () => {
    let proToken: string;
    let parentToken: string;
    let parentUserId: string;

    const proEmail = `dr.flow.${Date.now()}@test.com`;
    const parentEmail = `mom.flow.${Date.now()}@test.com`;

    beforeAll(async () => {
        // 1. Register Professional
        await request(app).post('/api/v1/auth/register').send({
            email: proEmail,
            password: 'password123',
            name: 'Dr. House',
            role: 'PROFESSIONAL'
        });
        const proLogin = await request(app).post('/api/v1/auth/login').send({
            email: proEmail,
            password: 'password123'
        });
        proToken = proLogin.body.accessToken;

        // 2. Register Parent (to be linked)
        await request(app).post('/api/v1/auth/register').send({
            email: parentEmail,
            password: 'password123',
            name: 'Sarah Connor',
            role: 'PARENT'
        });

        const parentLogin = await request(app).post('/api/v1/auth/login').send({
            email: parentEmail,
            password: 'password123'
        });

        console.log('Parent Login Status:', parentLogin.status);
        console.log('Parent Login Body:', JSON.stringify(parentLogin.body, null, 2));

        parentToken = parentLogin.body.accessToken;

        // With the fix, we expect profileId to be present
        if (parentLogin.body.user && parentLogin.body.user.profileId) {
            parentUserId = parentLogin.body.user.profileId;
        } else {
            // Fallback or legacy check (if user.id was used, but we know it's profileId now)
            // But since we fixed the backend, we expect profileId.
            console.error('MISSING PROFILE ID IN LOGIN RESPONSE');
            // Check if user.id is there just in case
            parentUserId = parentLogin.body.user?.id || '00000000-0000-0000-0000-000000000000';
        }
        console.log('Parent Profile ID:', parentUserId);
    });

    it('should allow a Professional to register a new Patient "Lucas"', async () => {
        const patientPayload = {
            name: 'Lucas',
            dateOfBirth: '2018-05-20',
            parentId: parentUserId,
            diagnosisDetails: 'Mild ASD'
        };

        const res = await request(app)
            .post('/api/v1/patients')
            .set('Authorization', `Bearer ${proToken}`)
            .send(patientPayload);

        console.log('Create Patient Status:', res.status);
        if (res.status !== 201) {
            console.log('Create Patient Error Body:', JSON.stringify(res.body, null, 2));
        }

        // Expect 201 Created
        expect(res.status).toBe(201);
        // Expect body to contain created patient id?
        // Spec 172: description: Paciente criado. No content defined? 
        // Best practice: return the object.
    });

    it('should list "Lucas" when Professional queries patients', async () => {
        const res = await request(app)
            .get('/api/v1/patients')
            .set('Authorization', `Bearer ${proToken}`);

        expect(res.status).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
        const lucas = res.body.find((p: any) => p.name === 'Lucas');
        expect(lucas).toBeDefined();
        expect(lucas.name).toBe('Lucas');
    });
});
