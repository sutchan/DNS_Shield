#!/usr/bin/env node
// scripts/checks/clean-stale-next-lock.mjs v3.23.8
// 构建前置：清理中断的 `next build` 遗留的陈旧 `.next/lock`。
// 背景：Next 16 用原生文件锁（非仅文件存在性）互斥构建，Windows 上进程被中断后
// 锁文件会残留（文件内容为空、无 PID 可读），导致下一次 `next build` 误报
// 「Another next build process is already running」。
// 判定：仅当锁文件可被删除（说明没有存活进程持有其 OS 锁）时才清理；
// 删除失败（EPERM/EBUSY）代表确有构建在运行，保留原状交由 Next 自行报错。
// 说明：POSIX 下 unlink 对被 flock 的文件也会成功，故仅 Windows 执行清理。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(import.meta.url), '..', '..', '..');
const LOCK_PATH = path.join(ROOT, '.next', 'lock');

if (process.platform !== 'win32' || !fs.existsSync(LOCK_PATH)) {
  process.exit(0);
}

try {
  fs.rmSync(LOCK_PATH);
  console.log('[prebuild] 已清理陈旧的 .next/lock（无进程持有）');
} catch (error) {
  const code = error && typeof error === 'object' ? error.code : undefined;
  if (code === 'ENOENT') process.exit(0);
  console.log(`[prebuild] .next/lock 被存活构建进程持有，保留原状（${code || 'unknown'}）`);
}
