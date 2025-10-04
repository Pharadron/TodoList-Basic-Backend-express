import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/', async (_req, res) => {
  const [rows] = await pool.query('SELECT * FROM todos ORDER BY id DESC');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ error: 'title is required' });
  const [result] = await pool.query('INSERT INTO todos (title) VALUES (?)', [title.trim()]);
  const [rows] = await pool.query('SELECT * FROM todos WHERE id = ?', [result.insertId]);
  res.status(201).json(rows[0]);
});

router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const updates = [];
  const params = [];

  if (typeof title === 'string') {
    updates.push('title = ?');
    params.push(title.trim());
  }
  if (typeof completed === 'boolean') {
    updates.push('completed = ?');
    params.push(completed ? 1 : 0);
  }
  if (updates.length === 0) return res.status(400).json({ error: 'no fields to update' });

  params.push(id);
  await pool.query(`UPDATE todos SET ${updates.join(', ')} WHERE id = ?`, params);
  const [rows] = await pool.query('SELECT * FROM todos WHERE id = ?', [id]);
  if (!rows[0]) return res.status(404).json({ error: 'not found' });
  res.json(rows[0]);
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const [rows] = await pool.query('SELECT * FROM todos WHERE id = ?', [id]);
  if (!rows[0]) return res.status(404).json({ error: 'not found' });
  await pool.query('DELETE FROM todos WHERE id = ?', [id]);
  res.json({ ok: true });
});

export default router;
