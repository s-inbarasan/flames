import { rm } from "node:fs/promises";
import { spawn } from "node:child_process";

const runner = process.platform === "win32" ? "pnpm.cmd" : "pnpm";
const build = spawn(runner, ["exec", "vite", "build", "--mode", "production"], {
  cwd: new URL("..", import.meta.url),
  stdio: "inherit",
});

const code = await new Promise((resolve, reject) => {
  build.once("error", reject);
  build.once("exit", (exitCode) => resolve(exitCode ?? 1));
});

if (code !== 0) process.exit(code);

await rm(new URL("../dist/public/__manus__", import.meta.url), { recursive: true, force: true });
