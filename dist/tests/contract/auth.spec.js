"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = require("../../main/app");
describe('Auth Contract Tests', () => {
    const uniqueEmail = `test_${Date.now()}@example.com`;
    const userPayload = {
        email: uniqueEmail,
        password: 'password123',
        name: 'Test User',
        role: 'PARENT'
    };
    describe('POST /api/v1/auth/register', () => {
        it('should register a new user and return 201', async () => {
            const res = await (0, supertest_1.default)(app_1.app)
                .post('/api/v1/auth/register')
                .send(userPayload);
            expect(res.status).toBe(201);
            // OpenAPI spec says "Usuário criado com sucesso" description, content might be empty or present?
            // Spec says 201 description but no content schema defined explicitly in the response map for 201 in the provided snippet?
            // Checking spec lines 102-103: '201': description: Usuário criado com sucesso
            // It doesn't specify content. But usually it returns the user or empty.
            // I'll check if it returns valid JSON if anything.
        });
        it('should return 400 for invalid input', async () => {
            const invalidPayload = { ...userPayload, email: 'not-an-email' };
            const res = await (0, supertest_1.default)(app_1.app)
                .post('/api/v1/auth/register')
                .send(invalidPayload);
            expect(res.status).toBe(400);
        });
    });
    describe('POST /api/v1/auth/login', () => {
        // We need the user to exist first. Since tests might run in random order, reliant tests are bad.
        // But here we can rely on the previous test or just create another one if we could.
        // For now, I'll use the user created above, assuming sequential run or I'll register again (which might fail if duplicate).
        // Best approach: "beforeAll" setup or independent tests.
        // I'll try to login with the user created in the first test.
        it('should login successfully and return a token', async () => {
            // Ensure user exists (retry register if needed or ignore error if exists)
            // Ideally: separate test data.
            const loginPayload = {
                email: uniqueEmail,
                password: userPayload.password
            };
            const res = await (0, supertest_1.default)(app_1.app)
                .post('/api/v1/auth/login')
                .send(loginPayload);
            // If the register test failed or didn't run first, this fails. 
            // Better: Create a user inside this test or use beforeAll.
            if (res.status === 401 || res.status === 404) {
                // Try registering if login fails because user doesn't exist? 
                // No, clean testing patterns:
                await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/register').send(userPayload);
                // Retry login
                const res2 = await (0, supertest_1.default)(app_1.app).post('/api/v1/auth/login').send(loginPayload);
                expect(res2.status).toBe(200);
                expect(res2.body).toHaveProperty('accessToken');
            }
            else {
                expect(res.status).toBe(200);
                expect(res.body).toHaveProperty('accessToken');
                expect(typeof res.body.accessToken).toBe('string');
            }
        });
    });
});
