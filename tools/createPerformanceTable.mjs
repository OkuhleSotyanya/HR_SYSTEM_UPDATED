import pool from '../backend/config/db.js';

(async () => {
  try {
    console.log('Creating performance_reviews table if missing...');
    const createSql = `
      CREATE TABLE IF NOT EXISTS performance_reviews (
        employee_id INT PRIMARY KEY,
        name VARCHAR(100) DEFAULT NULL,
        position VARCHAR(100) DEFAULT NULL,
        department VARCHAR(100) DEFAULT NULL,
        excellent TINYINT(1) DEFAULT 0,
        satisfactory TINYINT(1) DEFAULT 0,
        unsatisfactory TINYINT(1) DEFAULT 0,
        hr_comment TEXT DEFAULT ''
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `;
    await pool.execute(createSql);
    console.log('Done: performance_reviews table is present (or created).');
    process.exit(0);
  } catch (err) {
    console.error('Error creating table:', err && err.message ? err.message : err);
    process.exit(2);
  }
})();
