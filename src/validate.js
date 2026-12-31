// Checks a request body and fills in default values.
const STATUSES = ['pending', 'in_progress', 'done'];
const PRIORITIES = ['low', 'medium', 'high'];

// True only for real calendar dates written as YYYY-MM-DD
const isDate = (v) =>
  typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v);

export function validateTask(body = {}) {
  const { title, due_date = null, status = 'pending', priority = 'medium' } = body;
  const errors = [];
  if (typeof title !== 'string' || !title.trim()) errors.push('title is required');
  if (due_date !== null && !isDate(due_date)) errors.push('due_date must be YYYY-MM-DD');
  if (!STATUSES.includes(status)) errors.push(`status must be one of: ${STATUSES.join(', ')}`);
  if (!PRIORITIES.includes(priority)) errors.push(`priority must be one of: ${PRIORITIES.join(', ')}`);
  return { errors, task: { title: title?.trim?.(), due_date, status, priority } };
}
