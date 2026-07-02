import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { initSockets } from './sockets/index.js';
import apiRoutes from './routes/index.js';

const app = express();
const server = createServer(app);
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());

// Webhook route needs raw body, so we put it before express.json()
app.use('/api/donations/webhook', express.raw({ type: 'application/json' }));

app.use(express.json());

// Init Sockets
initSockets(server);

// Routes
app.use('/api', apiRoutes);

// Health check / hello world
app.get('/', (_req, res) => {
  res.json({
    service: 'ReTreevolution API',
    status: 'running',
    version: '0.1.0',
    timestamp: new Date().toISOString(),
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`🌳 ReTreevolution API running on http://localhost:${PORT}`);
});
