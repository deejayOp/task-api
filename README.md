# Task API — User Guide

## Overview
Students lose track of school tasks and deadlines. This REST API stores tasks so any app can create, view, update and delete them.

**Primary resource:** `tasks` (id, title, due_date, status, priority)

| Method | Endpoint | Action | Success |
|---|---|---|---|
| GET | /api/v1/tasks | List tasks | 200 |
| POST | /api/v1/tasks | Create | 201 |
| GET | /api/v1/tasks/{id} | Read one | 200 |
| PUT | /api/v1/tasks/{id} | Update | 200 |
| DELETE | /api/v1/tasks/{id} | Delete | 204 |

## Architecture
```mermaid
flowchart LR
  C[Client] -->|HTTP + JSON| S[Express API Server] -->|SQL| D[(SQLite Database)]
```

## Setup
Requires Node.js 22.13 or newer.
1. 1. `git clone https://github.com/deejayOp/task-api.git` then `cd task-api`
2. `npm install`
3. `npm start`
4. Open http://localhost:3000/docs (Swagger UI)

Run tests with `npm test`.

## Design choices
- Plural noun `tasks` and HTTP methods instead of action words in URLs.
- `/v1` allows future versions without breaking existing clients.
- 201 for created, 204 for deleted, 400 for invalid input, 404 for missing items.
- PUT replaces the whole task.
- One error shape everywhere: `{ "error": { "message", "details" } }`.

## Structure
- `src/server.js` start, `src/app.js` app setup, `src/routes.js` CRUD, `src/validate.js` rules, `src/db.js` database
- `tests/` tests, `openapi.yaml` API contract
