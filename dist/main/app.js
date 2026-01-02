"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const dotenv_1 = __importDefault(require("dotenv"));
const errorMiddleware_1 = require("../infrastructure/http/middleware/errorMiddleware");
const authRoutes_1 = require("../infrastructure/http/routes/authRoutes");
const clinicalRecordRoutes_1 = require("../infrastructure/http/routes/clinicalRecordRoutes");
const gameProgressRoutes_1 = require("../infrastructure/http/routes/gameProgressRoutes");
const patientRoutes_1 = require("../infrastructure/http/routes/patientRoutes");
const parentRoutes_1 = require("../infrastructure/http/routes/parentRoutes");
dotenv_1.default.config();
const app = (0, express_1.default)();
exports.app = app;
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
console.log('📍 Registering routes...');
app.use('/api/v1/auth', authRoutes_1.authRouter);
app.use('/api/v1/clinical-records', clinicalRecordRoutes_1.clinicalRecordRouter);
app.use('/api/v1/game-progress', gameProgressRoutes_1.gameProgressRouter); // Legacy
app.use('/api/v1/game-sessions', gameProgressRoutes_1.gameProgressRouter); // New Alias
app.use('/api/v1/patients', patientRoutes_1.patientRouter);
app.use('/api/v1/parents', parentRoutes_1.parentRouter);
console.log('✅ Parent routes loaded');
app.get('/api/v1/health', (req, res) => res.status(200).json({ status: 'ok' }));
// Keep-alive for Render (internal ping)
const RENDER_URL = process.env.RENDER_EXTERNAL_URL;
if (RENDER_URL) {
    setInterval(() => {
        const https = require('https');
        https.get(`${RENDER_URL}/api/v1/health`, (res) => {
            console.log('Keep-alive ping sent to:', RENDER_URL);
        }).on('error', (err) => {
            console.error('Keep-alive ping failed:', err.message);
        });
    }, 60000); // 1 minute
}
console.log('✅ All routes registered including /api/v1/parents');
// Global Error Handler
app.use(errorMiddleware_1.errorHandler);
