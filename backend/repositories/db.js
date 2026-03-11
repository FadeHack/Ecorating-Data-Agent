/**
 * repositories/db.js
 *
 * Initializes the SQLite database connection using better-sqlite3.
 * Creates the required tables if they don't exist.
 */

import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import config from '../config/index.js';

// Ensure the directory for the database file exists
const dbDir = path.dirname(config.databaseUrl);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Connect to the database
const db = new Database(config.databaseUrl);
db.pragma('journal_mode = WAL'); // Better concurrency / performance

// Create the conversations table
// We store messages as a JSON string array for simplicity in this minimal app
db.exec(`
  CREATE TABLE IF NOT EXISTS conversations (
    id TEXT PRIMARY KEY,
    messages TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

console.log(`[Database] Connected to SQLite database at ${config.databaseUrl}`);

export default db;
