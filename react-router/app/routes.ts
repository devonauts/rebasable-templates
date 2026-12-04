import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  // Health check for Rebasable zero-downtime deploys (healthCheckPath: /healthz)
  route("healthz", "routes/healthz.ts"),
] satisfies RouteConfig;
