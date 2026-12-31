// Database layer: creates the SQLite file and the tasks table.
import { DatabaseSync } from 'node:sqlite';

export function createDb(file = 'data/tasks.db') {
  const db = new DatabaseSync(file);
  db.exec(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    due_date TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    priority TEXT NOT NULL DEFAULT 'medium'
  )`);
  return db;
}
