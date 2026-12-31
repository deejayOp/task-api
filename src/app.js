// Builds the Express app. Kept apart from server.js so tests can import it.
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { readFileSync } from 'node:fs';
import YAML from 'yaml';
import { taskRoutes } from './routes.js';

const spec = YAML.parse(readFileSync(new URL('../openapi.yaml', import.meta.url), 'utf8'));

export function createApp(db) {
  const app = express();
  app.use(express.json());
  app.get('/', (req, res) => res.redirect('/docs'));
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));
  app.use('/api/v1/tasks', taskRoutes(db));
  app.use((req, res) => res.status(404).json({ error: { message: 'Route not found' } }));
  app.use((err, req, res, next) => {
    const code = err.status || 500; // body parser errors carry a 4xx status
    const message = err.type === 'entity.parse.failed' ? 'Malformed JSON'
      : code < 500 ? err.message : 'Internal server error';
    res.status(code).json({ error: { message } });
  });
  return app;
}
