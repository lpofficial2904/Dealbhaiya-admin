import { ensureAdmin, adminPort, stopOwnedServer } from "./runtime.mjs";

try {
  const runtime = await ensureAdmin();
  console.log(`DealBhaiya admin: http://localhost:${adminPort}`);
  if (runtime.reused) {
    console.log(
      `Next.js is already running (${runtime.mode}); reusing it. No second server was started.`,
    );
  } else {
    const shutdown = () => {
      stopOwnedServer(runtime.child);
      process.exit(0);
    };
    process.once("SIGINT", shutdown);
    process.once("SIGTERM", shutdown);
    runtime.child.once("exit", (code) => process.exit(code || 0));
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
