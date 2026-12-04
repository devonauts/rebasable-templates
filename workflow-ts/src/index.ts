/**
 * Rebasable Workflows starter (TypeScript).
 * Each task call runs in its own container with retries and a timeout; `ctx.map` fans out to child tasks.
 * Try it locally: npm run build && npm run local -- report '{"urls":["https://example.com"]}'
 */
import { task } from '@rebasable/sdk';

/** Fetch one URL and report its status and size. Retried up to 5 times on failure. */
export const check = task('check', { retry: { maxAttempts: 5 }, timeoutSec: 60 }, async (input: { url: string }) => {
  const started = Date.now();
  const res = await fetch(input.url, { redirect: 'follow' });
  const body = await res.arrayBuffer();
  return { url: input.url, status: res.status, bytes: body.byteLength, ms: Date.now() - started };
});

/** Check many URLs in parallel (one child task per URL) and summarise. Runs every day at 06:00 UTC. */
export const report = task(
  'report',
  { timeoutSec: 600, schedules: [{ cron: '0 6 * * *', input: { urls: ['https://rebasable.com', 'https://example.com'] } }] },
  async (input: { urls: string[] }, ctx) => {
    const results = await ctx.map(check, input.urls.map((url) => ({ url })));
    const failing = results.filter((r) => r.status >= 400);
    return { checked: results.length, failing: failing.map((r) => r.url), results };
  },
);
