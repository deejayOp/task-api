// Entry point: opens the database and starts the server.
import { createApp } from './app.js';
import { createDb } from './db.js';

const port = process.env.PORT || 3000;
createApp(createDb()).listen(port, () => console.log(`Docs: http://localhost:${port}/docs`));
