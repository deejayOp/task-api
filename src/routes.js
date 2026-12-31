// CRUD routes for the "tasks" resource.
import { Router } from 'express';
import { validateTask } from './validate.js';

const fail = (res, code, message, details) =>
  res.status(code).json({ error: { message, ...(details && { details }) } });

export function taskRoutes(db) {
  const router = Router();
  const find = (id) => db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

  // Load the task once for every route that has :id
  router.param('id', (req, res, next, id) => {
    req.task = /^\d{1,15}$/.test(id) ? find(Number(id)) : undefined;
    return req.task ? next() : fail(res, 404, 'Task not found');
  });

  router.get('/', (req, res) => res.json(db.prepare('SELECT * FROM tasks ORDER BY id').all()));
  router.get('/:id', (req, res) => res.json(req.task));

  router.post('/', (req, res) => {
    const { errors, task } = validateTask(req.body);
    if (errors.length) return fail(res, 400, 'Invalid task', errors);
    const { lastInsertRowid } = db
      .prepare('INSERT INTO tasks (title, due_date, status, priority) VALUES (?, ?, ?, ?)')
      .run(task.title, task.due_date, task.status, task.priority);
    res.status(201).location(`/api/v1/tasks/${lastInsertRowid}`).json(find(lastInsertRowid));
  });

  // PUT replaces the whole task; omitted fields return to their defaults
  router.put('/:id', (req, res) => {
    const { errors, task } = validateTask(req.body);
    if (errors.length) return fail(res, 400, 'Invalid task', errors);
    db.prepare('UPDATE tasks SET title = ?, due_date = ?, status = ?, priority = ? WHERE id = ?')
      .run(task.title, task.due_date, task.status, task.priority, req.task.id);
    res.json(find(req.task.id));
  });

  router.delete('/:id', (req, res) => {
    db.prepare('DELETE FROM tasks WHERE id = ?').run(req.task.id);
    res.status(204).end();
  });

  return router;
}
