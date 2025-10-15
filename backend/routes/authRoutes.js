import express from 'express';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  console.log('Auth login attempt for:', email);

  try {
    // defensive: ensure email/password present
    if (!email || !password) {
      console.warn('Missing email or password in login request');
      return res.status(400).json({ message: 'Missing email or password' });
    }

    const [rows] = await pool.execute('SELECT * FROM login WHERE email = ?', [email]);

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Email not found' });
    }

    const user = rows[0];

    if (user.password !== password) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    const payload = { id: user.id, email: user.email };
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'hardcodedsecret', { expiresIn: '2h' });

    // Return minimal user info and token
    res.json({ message: 'Login successful', token, user: { id: user.id, email: user.email } });
  } catch (error) {
    console.error('Auth login error stack:', error && error.stack ? error.stack : error);
    res.status(500).json({ message: 'Server error', error: error.message || String(error) });
  }
});

export default router;
