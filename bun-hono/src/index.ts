// Bun + Hono starter for Rebasable. Bun serves the default export on $PORT.
import { Hono } from 'hono';

const app = new Hono();

app.get('/', (c) =>
  c.json({
    message: 'Hello from Bun + Hono on Rebasable',
    service: process.env.REBASABLE_SERVICE_NAME ?? null,
    bun: Bun.version,
  }),
);
app.get('/healthz', (c) => c.text('ok'));

export default {
  port: Number(process.env.PORT ?? 3000),
  hostname: '0.0.0.0',
  fetch: app.fetch,
};
