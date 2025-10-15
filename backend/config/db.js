import mysql from'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Ensure we load the .env file located in the backend folder regardless of cwd
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Optional: helpful debug when troubleshooting env issues (can be removed later)
console.log('Loaded DB env (partial):', {
  DB_HOST: process.env.DB_HOST ? 'set' : 'unset',
  DB_USER: process.env.DB_USER ? 'set' : 'unset',
  DB_NAME: process.env.DB_NAME ? 'set' : 'unset'
});

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;