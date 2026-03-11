/**
 * server.js
 *
 * Express application entry point for the Eco-Rating backend.
 * Sets up middleware, mounts routes, and starts the HTTP server.
 */

import express from 'express';
import cors from 'cors';
import config from './config/index.js';
import rateLimit from 'express-rate-limit';

const app = express();

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Health Check ──────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    environment: config.nodeEnv,
    model: config.modelName,
    timestamp: new Date().toISOString(),
  });
});

// ─── Routes ────────────────────────────────────────────────────────────────────
const apiLimiter = rateLimit({ windowMs: 60 * 1000, max: 20, message: { error: 'Too many requests' }});
import agentRoutes from './routes/agent.routes.js';
app.use('/agent', apiLimiter, agentRoutes);


// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[Server] Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`[Server] Eco-Rating backend running on http://localhost:${config.port}`);
  console.log(`[Server] Environment: ${config.nodeEnv}`);
  console.log(`[Server] LLM Model: ${config.modelName}`);
});

export default app;
