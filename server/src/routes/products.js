import express from 'express';
import { all, get, run } from '../db/connection.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

// Public: list and get
router.get('/', async (_req, res) => {
  const products = await all('SELECT * FROM products ORDER BY created_at DESC');
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const product = await get('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

// Protected: create, update, delete
router.post('/', requireAuth, async (req, res) => {
  const { name, price, description, image_url } = req.body;
  if (!name || price === undefined) return res.status(400).json({ error: 'Missing fields' });
  const result = await run('INSERT INTO products (name, price, description, image_url) VALUES (?, ?, ?, ?)', [
    name,
    Number(price),
    description || '',
    image_url || ''
  ]);
  const created = await get('SELECT * FROM products WHERE id = ?', [result.lastID]);
  res.status(201).json(created);
});

router.put('/:id', requireAuth, async (req, res) => {
  const { name, price, description, image_url } = req.body;
  const existing = await get('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  await run('UPDATE products SET name = ?, price = ?, description = ?, image_url = ? WHERE id = ?', [
    name ?? existing.name,
    price !== undefined ? Number(price) : existing.price,
    description ?? existing.description,
    image_url ?? existing.image_url,
    req.params.id,
  ]);
  const updated = await get('SELECT * FROM products WHERE id = ?', [req.params.id]);
  res.json(updated);
});

router.delete('/:id', requireAuth, async (req, res) => {
  const existing = await get('SELECT * FROM products WHERE id = ?', [req.params.id]);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  await run('DELETE FROM products WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

export default router;


