import { Router } from 'express';
import { getTasks } from '../db.js';

const router = Router();

// tamamlanan görev sayısı
router.get('/completed', async (req, res) => {
  const tasks = await getTasks();
  const completed = tasks.filter((t) => t.status === 'completed').length;
  res.json({ completed });
});

// bekleyen (tamamlanmamış) görev sayısı
router.get('/pending', async (req, res) => {
  const tasks = await getTasks();
  const pending = tasks.filter((t) => t.status !== 'completed').length;
  res.json({ pending });
});

// genel özet
router.get('/summary', async (req, res) => {
  const tasks = await getTasks();
  const count = (field, value) => tasks.filter((t) => t[field] === value).length;

  res.json({
    total: tasks.length,
    todo: count('status', 'todo'),
    inProgress: count('status', 'in-progress'),
    completed: count('status', 'completed'),
    highPriority: count('priority', 'high'),
  });
});

export default router;
