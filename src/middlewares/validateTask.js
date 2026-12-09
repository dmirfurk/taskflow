const statuses = ['todo', 'in-progress', 'completed'];
const priorities = ['low', 'medium', 'high'];

// görev eklerken ve güncellerken gelen veriyi kontrol eder
export function validateTask(req, res, next) {
  req.body = req.body ?? {};
  const { title, description, status, priority, assignee } = req.body;
  const errors = [];

  if (title === undefined) {
    if (req.method === 'POST') errors.push('title zorunlu');
  } else if (typeof title !== 'string' || title.trim().length < 3) {
    errors.push('title en az 3 karakter olmalı');
  }

  if (description !== undefined && (typeof description !== 'string' || description.length > 500)) {
    errors.push('description en fazla 500 karakterlik bir metin olmalı');
  }

  // assignee boş bırakılabilir (null), verilirse en az 2 karakter olmalı
  if (assignee !== undefined && assignee !== null && (typeof assignee !== 'string' || assignee.trim().length < 2)) {
    errors.push('assignee en az 2 karakter olmalı');
  }

  if (status !== undefined && !statuses.includes(status)) {
    errors.push('status todo, in-progress ya da completed olmalı');
  }

  if (priority !== undefined && !priorities.includes(priority)) {
    errors.push('priority low, medium ya da high olmalı');
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }
  next();
}
