import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { get, run } from '../db/connection.js';

const router = express.Router();

router.post('/register', async (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) return res.status(400).json({ error: 'Missing fields' });
  const existing = await get('SELECT id FROM users WHERE email = ?', [email]);
  if (existing) return res.status(409).json({ error: 'Email already in use' });
  const hash = await bcrypt.hash(password, 10);
  const result = await run('INSERT INTO users (email, password_hash, name, is_admin) VALUES (?, ?, ?, 0)', [email, hash, name]);
  const user = { id: result.lastID, email, name, is_admin: 0 };
  const token = jwt.sign(user, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });
  res.json({ token, user });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  const userRow = await get('SELECT * FROM users WHERE email = ?', [email]);
  if (!userRow) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, userRow.password_hash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const user = { id: userRow.id, email: userRow.email, name: userRow.name, is_admin: userRow.is_admin };
  const token = jwt.sign(user, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });
  res.json({ token, user });
});

export default router;


