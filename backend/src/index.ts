import 'dotenv/config';
import Fastify from 'fastify';
import { db } from './db.js';
import { registerInertia } from './inertia.js';

const app = Fastify({ logger: true });

registerInertia(app);

app.get('/', async (_req, reply) => {
  return reply.inertia('Home', { message: 'Hello from Inertia + Fastify' });
});

app.get('/api/health', async () => {
  const { rows } = await db.query('SELECT 1 AS ok');
  return { ok: rows[0].ok === 1 };
});

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '0.0.0.0';

app.listen({ port, host }).catch((err) => {
  app.log.error(err);
  process.exit(1);
});
