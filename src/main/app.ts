import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { errorHandler } from '../infrastructure/http/middleware/errorMiddleware';
import { authRouter } from '../infrastructure/http/routes/authRoutes';
import { clinicalRecordRouter } from '../infrastructure/http/routes/clinicalRecordRoutes';
import { gameProgressRouter } from '../infrastructure/http/routes/gameProgressRoutes';
import { patientRouter } from '../infrastructure/http/routes/patientRoutes';
import { parentRouter } from '../infrastructure/http/routes/parentRoutes';

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
console.log('📍 Registering routes...');
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/clinical-records', clinicalRecordRouter);
app.use('/api/v1/game-progress', gameProgressRouter); // Legacy
app.use('/api/v1/game-sessions', gameProgressRouter); // New Alias
app.use('/api/v1/patients', patientRouter);
app.use('/api/v1/parents', parentRouter);
console.log('✅ Parent routes loaded');
app.get('/api/v1/health', (req, res) => res.status(200).json({ status: 'ok' }));

// Keep-alive for Render (internal ping)
const RENDER_URL = process.env.RENDER_EXTERNAL_URL;
if (RENDER_URL) {
    setInterval(() => {
        const https = require('https');
        https.get(`${RENDER_URL}/api/v1/health`, (res: any) => {
            console.log('Keep-alive ping sent to:', RENDER_URL);
        }).on('error', (err: any) => {
            console.error('Keep-alive ping failed:', err.message);
        });
    }, 60000); // 1 minute
}

console.log('✅ All routes registered including /api/v1/parents');

// Global Error Handler
app.use(errorHandler);

export { app };
