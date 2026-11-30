import fs from "node:fs/promises";
import net from "node:net";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { projectIdentity } from "./runtime-identity.mjs";

export const adminRoot = fileURLToPath(new URL("..", import.meta.url));
export const adminPort = Number(process.env.ADMIN_PORT || 5174);
const project = projectIdentity(adminRoot);
const lockPath = path.join(adminRoot, ".next-start.lock");
const pause = (milliseconds) =>
  new Promise((resolve) => setTimeout(resolve, milliseconds));

async function portIsOpen(port) {
  return new Promise((resolve) => {
    const socket = net.connect(port, "127.0.0.1");
    const finish = (open) => {
      socket.destroy();
      resolve(open);
    };
    socket.setTimeout(1000);
    socket.once("connect", () => finish(true));
    socket.once("error", () => finish(false));
    socket.once("timeout", () => finish(false));
  });
}

export async function inspectServer(port) {
  if (!(await portIsOpen(port))) return { occupied: false, matches: false };
  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/runtime`, {
      signal: AbortSignal.timeout(5000),
      redirect: "manual",
    });
    const data = await response.json();
    return {
      occupied: true,
      matches:
        data.application === "dealbhaiya-next" && data.project === project,
      mode: data.mode,
    };
  } catch {
    return { occupied: true, matches: false };
  }
}

export function stopOwnedServer(child) {
  if (!child?.pid || child.exitCode !== null || child.killed) return;
  if (process.platform === "win32") {
    // Stop only the process tree started by this command, including Next's worker.
    const result = spawnSync(
      path.join(
        process.env.SystemRoot || "C:\Windows",
        "System32",
        "taskkill.exe",
      ),
      ["/PID", String(child.pid), "/T", "/F"],
      { windowsHide: true, stdio: "ignore" },
    );
    if (result.status === 0) return;
  }
  child.kill();
}

async function claimStartup() {
  const deadline = Date.now() + 45000;
  while (Date.now() < deadline) {
    try {
      const lock = await fs.open(lockPath, "wx");
      await lock.writeFile(String(process.pid));
      await lock.close();
      return;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      try {
        const owner = Number(await fs.readFile(lockPath, "utf8"));
        if (Number.isInteger(owner) && owner > 0) {
          try {
            process.kill(owner, 0);
          } catch (failure) {
            if (failure.code === "ESRCH") await fs.unlink(lockPath);
          }
        } else if (Date.now() - (await fs.stat(lockPath)).mtimeMs > 5000) {
          await fs.unlink(lockPath);
        }
      } catch (failure) {
        if (failure.code !== "ENOENT") throw failure;
      }
      await pause(200);
    }
  }
  throw new Error("Another startup is still running. Wait briefly and retry.");
}

export async function ensureAdmin({ production = false } = {}) {
  let running = await inspectServer(adminPort);
  if (running.matches) return { reused: true, mode: running.mode, child: null };

  // Serialize admin starts so both commands can be launched together.
  await claimStartup();
  let child;
  const cancelStartup = () => {
    stopOwnedServer(child);
    fs.unlink(lockPath)
      .catch(() => {})
      .finally(() => process.exit(0));
  };
  process.once("SIGINT", cancelStartup);
  process.once("SIGTERM", cancelStartup);
  try {
    running = await inspectServer(adminPort);
    if (running.matches)
      return { reused: true, mode: running.mode, child: null };
    if (running.occupied)
      throw new Error(
        `Port ${adminPort} is used by another server. Stop that server or set ADMIN_PORT to an unused port.`,
      );

    child = spawn(
      process.execPath,
      [
        path.join(adminRoot, "node_modules/next/dist/bin/next"),
        production ? "start" : "dev",
        ...(!production ? ["--webpack"] : []),
        "--port",
        String(adminPort),
      ],
      { cwd: adminRoot, stdio: "inherit", windowsHide: true },
    );
    let spawnError;
    child.once("error", (error) => {
      spawnError = error;
    });
    const deadline = Date.now() + 45000;
    while (Date.now() < deadline) {
      if (spawnError) throw spawnError;
      if (child.exitCode !== null)
        throw new Error(`Next.js exited with code ${child.exitCode}.`);
      running = await inspectServer(adminPort);
      if (running.matches) return { reused: false, mode: running.mode, child };
      await pause(250);
    }
    throw new Error(
      "Next.js did not become ready. Check the startup messages above.",
    );
  } catch (error) {
    stopOwnedServer(child);
    throw error;
  } finally {
    process.removeListener("SIGINT", cancelStartup);
    process.removeListener("SIGTERM", cancelStartup);
    await fs.unlink(lockPath).catch(() => {});
  }
}
