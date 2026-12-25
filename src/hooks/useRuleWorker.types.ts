// src/hooks/useRuleWorker.types.ts v3.23.31
// useRuleWorker 的公开类型与阈值常量（从主文件拆出以控制主文件行数 ≤200）。
// 主文件 useRuleWorker.ts 仍 re-export 本文件内容，对外 API 保持不变。
import type { ParsedData } from '../types';
import type { ParseStats } from '../types/formats';

/** 超过该行数才移交 Worker：低于此规模同步解析更快，避免 Worker 启动开销 */
export const WORKER_LINE_THRESHOLD = 5000;

export type RuleWorkerResult =
  | { kind: 'parsed'; data: ParsedData; stats: ParseStats; elapsed: number }
  | { kind: 'text'; text: string; removedCount?: number; elapsed: number };

export interface RuleProgress {
  processed: number;
  total: number;
  /** 处理耗时（毫秒）；任务进行中为 null，完成后写入 */
  elapsed: number | null;
}

export interface PendingTask {
  // 允许 null：表示任务已过期被作废（调用方按序号守卫丢弃，不触发主线程兜底重解析）
  resolve: (value: RuleWorkerResult | null) => void;
  onProgress?: (progress: { processed: number; total: number }) => void;
}
