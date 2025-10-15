import pool from '../backend/config/db.js';

(async () => {
  try {
    console.log('Running DB test query...');
    const [rows] = await pool.execute('SELECT 1 + 1 AS result');
    console.log('Query result:', rows);
    const [tables] = await pool.execute("SHOW TABLES LIKE 'performance_reviews'");
    console.log("performance_reviews table check:", tables.length > 0 ? 'exists' : 'missing');
    process.exit(0);
  } catch (err) {
    console.error('DB test error:', err && err.message ? err.message : err);
    process.exit(2);
  }
})();
