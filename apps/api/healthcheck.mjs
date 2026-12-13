// Container health check: `node apps/api/healthcheck.mjs`. The image has neither
// curl nor wget, and Coolify needs a command to know when a new container is
// ready before it stops the old one.
try {
  const res = await fetch(`http://127.0.0.1:${process.env.PORT ?? 8080}/api/health`, {
    signal: AbortSignal.timeout(4000),
  });
  process.exit(res.ok ? 0 : 1);
} catch {
  process.exit(1);
}
