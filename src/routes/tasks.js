import { Router } from 'express';
import { getTasks, saveTasks } from '../db.js';
import { validateTask } from '../middlewares/validateTask.js';

const router = Router();

// görevleri listele, ?status= ve ?priority= ile filtrele
router.get('/', async (req, res) => {
  const { status, priority } = req.query;
  let tasks = await getTasks();

  if (status) tasks = tasks.filter((t) => t.status === status);
  if (priority) tasks = tasks.filter((t) => t.priority === priority);

  res.json(tasks);
});

// bir çalışanın görevleri: /api/tasks/assignee/musa
router.get('/assignee/:name', async (req, res) => {
  const tasks = await getTasks();
  res.json(tasks.filter((t) => t.assignee === req.params.name));
});

// başlıkta ve açıklamada ara: /api/tasks/search?keyword=api
router.get('/search', async (req, res) => {
  const keyword = (req.query.keyword || '').toLowerCase();
  if (!keyword) {
    return res.status(400).json({ error: 'keyword gerekli' });
  }

  const tasks = await getTasks();
  const result = tasks.filter(
    (t) => t.title.toLowerCase().includes(keyword) || t.description.toLowerCase().includes(keyword)
  );
  res.json(result);
});

// görev detayı
router.get('/:id', async (req, res) => {
  const tasks = await getTasks();
  const task = tasks.find((t) => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ error: 'Görev bulunamadı' });
  }
  res.json(task);
});

// görev ekle
router.post('/', validateTask, async (req, res) => {
  const tasks = await getTasks();
  const lastId = tasks.length > 0 ? tasks[tasks.length - 1].id : 0;

  const task = {
    id: lastId + 1,
    title: req.body.title,
    description: req.body.description || '',
    status: req.body.status || 'todo',
    priority: req.body.priority || 'medium',
    assignee: req.body.assignee || null,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);
  await saveTasks(tasks);
  res.status(201).json(task);
});

// görevi güncelle, sadece gönderilen alanlar değişir
router.put('/:id', validateTask, async (req, res) => {
  const tasks = await getTasks();
  const task = tasks.find((t) => t.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ error: 'Görev bulunamadı' });
  }

  for (const field of ['title', 'description', 'status', 'priority', 'assignee']) {
    if (req.body[field] !== undefined) {
      task[field] = req.body[field];
    }
  }

  await saveTasks(tasks);
  res.json(task);
});

// görevi sil
router.delete('/:id', async (req, res) => {
  const tasks = await getTasks();
  const index = tasks.findIndex((t) => t.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: 'Görev bulunamadı' });
  }

  tasks.splice(index, 1);
  await saveTasks(tasks);
  res.json({ message: 'Görev silindi' });
});

export default router;
