import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const PORT = 3001;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor do Next.js encerrou com código ${server.exitCode}. Você rodou o build?`,
      );
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS / 1000}s.`);
}

export default async function setup({ provide }) {
  const nextBin = require.resolve("next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", PORT], {
    stdio: ["ignore", "ignore", "inherit"],
  });

  try {
    await waitForServer(server);
  } catch (error) {
    server.kill();
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return async () => {
    if (server.exitCode !== null) return;

    const exited = new Promise((resolve) => server.once("exit", resolve));
    server.kill("SIGTERM");
    await exited;
  };
}
