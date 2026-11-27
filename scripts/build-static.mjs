#!/usr/bin/env node
/**
 * 静态构建：把 src/app/api 临时移走（静态导出不允许服务端接口），
 * 构建完成后自动还原。产物在 out/，可直接放到 EdgeOne / OSS / 任意静态托管。
 */
import { existsSync, renameSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { dirname, join } from "node:path";

const api = join(process.cwd(), "src", "app", "api");
const parked = join(process.cwd(), "src", "app", "_api_parked");
let moved = false;

try {
  if (existsSync(api)) { renameSync(api, parked); moved = true; }
  // Turbopack 会再 spawn 一个 node；如果 PATH 里没有 node，构建会直接 panic。
  const nodeDir = dirname(process.execPath);
  const env = { ...process.env, PM_STATIC: "1", PATH: `${nodeDir}:${process.env.PATH ?? ""}` };
  execSync(`"${process.execPath}" "${join(process.cwd(), "node_modules", "next", "dist", "bin", "next")}" build --webpack`, {
    stdio: "inherit",
    env,
  });
  // GitHub Pages 默认走 Jekyll，会忽略 _next 目录；一个空文件即可关掉
  writeFileSync(join(process.cwd(), "out", ".nojekyll"), "");
} finally {
  if (moved && existsSync(parked)) renameSync(parked, api);
}
