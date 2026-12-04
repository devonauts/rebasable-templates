// Express starter for Rebasable. The platform sets PORT; health checks hit /healthz.
import express from 'express';

const app = express();
const port = Number(process.env.PORT ?? 3000);
const started = Date.now();

app.disable('x-powered-by');
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({
    message: 'Hello from Express on Rebasable',
    service: process.env.REBASABLE_SERVICE_NAME ?? null,
    url: process.env.REBASABLE_EXTERNAL_URL ?? null,
    uptimeSeconds: Math.round((Date.now() - started) / 1000),
  });
});

app.get('/healthz', (_req, res) => res.type('text').send('ok'));

app.post('/echo', (req, res) => res.json({ youSent: req.body }));

const server = app.listen(port, '0.0.0.0', () => console.log(`listening on 0.0.0.0:${port}`));

// Zero-downtime deploys send SIGTERM to the old instance: finish in-flight requests, then exit.
process.on('SIGTERM', () => server.close(() => process.exit(0)));
