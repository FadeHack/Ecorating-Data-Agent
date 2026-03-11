/**
 * config/index.js
 *
 * Centralized configuration module.
 * Loads environment variables from .env and exports them
 * as a single config object used across the backend.
 */

import 'dotenv/config';

const config = {
  // Server
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || 'development',

  // Groq LLM
  groqApiKey: process.env.GROQ_API_KEY,
  modelName: process.env.MODEL_NAME || 'llama-3.3-70b-versatile',
  fallbackModelName: process.env.FALLBACK_MODEL_NAME || 'llama-3.1-8b-instant',

  // Database
  databaseUrl: process.env.DATABASE_URL || './data/eco_rating.db',
};

// Validate required environment variables on startup
const required = ['GROQ_API_KEY'];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(`[Config] Missing required environment variables: ${missing.join(', ')}`);
  console.error('[Config] Please copy .env.example to .env and fill in your values.');
  process.exit(1);
}

export default config;
