import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

router.get('/', async (_req, res) => {
  const { rows } = await pool.query('SELECT * FROM todos ORDER BY id DESC');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ error: 'title is required' });

  const { rows } = await pool.query(
    'INSERT INTO todos (title) VALUES ($1) RETURNING *',
    [title.trim()]
  );
  res.status(201).json(rows[0]);
});

router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;


  const sets = [];
  const params = [];
  let idx = 1;

  if (typeof title === 'string') {
    sets.push(`title = $${idx++}`);
    params.push(title.trim());
  }
  if (typeof completed === 'boolean') {
    sets.push(`completed = $${idx++}`);
    params.push(completed);
  }
  if (sets.length === 0) return res.status(400).json({ error: 'no fields to update' });

  params.push(id);
  const { rows } = await pool.query(
    `UPDATE todos SET ${sets.join(', ')} WHERE id = $${idx} RETURNING *`,
    params
  );

  if (!rows[0]) return res.status(404).json({ error: 'not found' });
  res.json(rows[0]);
});


router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const { rows } = await pool.query('DELETE FROM todos WHERE id = $1 RETURNING id', [id]);
  if (!rows[0]) return res.status(404).json({ error: 'not found' });
  res.json({ ok: true });
});

export default router;
