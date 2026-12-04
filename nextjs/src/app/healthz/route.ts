// Health check for Rebasable zero-downtime deploys (healthCheckPath: /healthz).
export function GET() {
  return new Response('ok', { headers: { 'content-type': 'text/plain' } });
}
