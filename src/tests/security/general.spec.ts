import request from 'supertest';
import { app } from '../../main/app';

describe('Security Tests', () => {

    it('should have Helmet headers enabled (X-DNS-Prefetch-Control)', async () => {
        const res = await request(app).get('/health'); // or any endpoint
        expect(res.headers['x-dns-prefetch-control']).toBeDefined();
    });

    it('should not expose X-Powered-By header', async () => {
        const res = await request(app).get('/health');
        expect(res.headers['x-powered-by']).toBeUndefined();
    });

    it('should return 404 for unknown routes (Standard handling)', async () => {
        const res = await request(app).get('/api/v1/unknown-route-123');
        expect(res.status).toBe(404);
    });

    // Rate limiting test would require hammering the API, might make tests slow. 
    // Just verifying existence of rate limit headers if implemented, or manually configuring it.
    // For now, basic headers check.
});
