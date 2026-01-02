import dotenv from 'dotenv';
dotenv.config();

import { app } from './app';

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// Keep process alive
server.on('error', (err: Error) => {
    console.error('Server error:', err);
});

process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down...');
    server.close();
});
