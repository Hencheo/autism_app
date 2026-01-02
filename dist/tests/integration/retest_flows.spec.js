"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../../main/app");
describe('QA Retest Flows', () => {
    let doctorToken;
    let parentToken;
    let parentUserId;
    const doctorEmail = `qa.doctor.${Date.now()}@test.com`;
    const parentEmail = `qa.parent.${Date.now()}@test.com`;
    // Setup: Create Users
    beforeAll(async () => {
        // Register Doctor
        await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/register').send({
            email: doctorEmail,
            password: 'password123',
            name: 'Dr. QA',
            role: 'PROFESSIONAL'
        });
        // Register Parent
        const parentReg = await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/register').send({
            email: parentEmail,
            password: 'password123',
            name: 'Parent QA',
            role: 'PARENT'
        });
        // Login Parent to get ID (needed for creating patient)
        const parentLogin = await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/login').send({
            email: parentEmail,
            password: 'password123'
        });
        parentUserId = parentLogin.body.user?.profileId || parentLogin.body.user?.id;
    });
    describe('Fluxo 1: Médico', () => {
        it('Step 1: Login Médico (Deve retornar token)', async () => {
            const res = await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/login').send({
                email: doctorEmail,
                password: 'password123'
            });
            expect(res.status).toBe(200);
            expect(res.body.accessToken).toBeDefined();
            doctorToken = res.body.accessToken;
        });
        it('Step 2: Listar Pacientes (Não deve retornar 401)', async () => {
            const res = await (0, supertest_1.default)(app_1.app)
                .get('/api/v1/patients')
                .set('Authorization', `Bearer ${doctorToken}`);
            // Checking specifically that it is NOT 401
            if (res.status === 401) {
                console.error('Listar Pacientes returned 401 Unauthorized');
            }
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body)).toBe(true);
        });
        it('Step 3: Criar Paciente (Deve aparecer na lista)', async () => {
            const patientPayload = {
                name: 'Paciente Teste QA',
                dateOfBirth: '2020-01-01',
                parentId: parentUserId, // Linked to the created parent
                diagnosisDetails: 'Testing Flow'
            };
            // Create
            const createRes = await (0, supertest_1.default)(app_1.app)
                .post('/api/v1/patients')
                .set('Authorization', `Bearer ${doctorToken}`)
                .send(patientPayload);
            expect(createRes.status).toBe(201);
            // Verify in List
            const listRes = await (0, supertest_1.default)(app_1.app)
                .get('/api/v1/patients')
                .set('Authorization', `Bearer ${doctorToken}`);
            expect(listRes.status).toBe(200);
            const found = listRes.body.find((p) => p.name === 'Paciente Teste QA');
            expect(found).toBeDefined();
        });
    });
    describe('Fluxo 2: Pais', () => {
        it('Step 1: Login Pais (Acesso ao Dashboard)', async () => {
            const res = await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/login').send({
                email: parentEmail,
                password: 'password123'
            });
            expect(res.status).toBe(200);
            expect(res.body.accessToken).toBeDefined();
            parentToken = res.body.accessToken;
        });
        it('Step 2: Validar Token em Rota Protegida (Simulando Dashboard)', async () => {
            // Using /patients or another protected route to verify the token works
            // If there was a specific /dashboard route, we would use that.
            // For now, checking if we can access patients (even if empty) confirms access.
            const res = await (0, supertest_1.default)(app_1.app)
                .get('/api/v1/patients')
                .set('Authorization', `Bearer ${parentToken}`);
            // Parent might get 200 (empty list or own kids) or 403 (Forbidden) depending on RBAC.
            // But definitely expecting NOT 401 (Unauthorized).
            expect(res.status).not.toBe(401);
        });
    });
});
