// src/browser/fileUtils.ts v3.23.31
import { logger } from '../utils/logger';
import { isSameOriginPath } from '../utils/fetchGuards';
import { MAX_RESPONSE_SIZE, readBodyWithSizeLimit } from './bodyReader';

const MAX_URL_LENGTH = 2048;
const MAX_FILENAME_LENGTH = 255;
const SAFE_FILENAME_PATTERN = /^[a-zA-Z0-9._-]+$/;

export const isValidHttpUrl = (url: string): boolean => {
  if (!url || url.length > MAX_URL_LENGTH) {
    return false;
  }
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
};

const sanitizeFilename = (filename: string): string => {
  if (!filename) return 'download.txt';
  let safeName = filename.replace(/[\/\\<>:"|?*\x00-\x1f]/g, '_');
  safeName = safeName.replace(/\.+/g, '.').replace(/^\.+|\.+$/g, '');
  if (!SAFE_FILENAME_PATTERN.test(safeName)) {
    safeName = safeName.replace(/[^a-zA-Z0-9._-]/g, '_');
  }
  if (safeName.length > MAX_FILENAME_LENGTH) {
    const extIndex = safeName.lastIndexOf('.');
    if (extIndex > 0) {
      const ext = safeName.substring(extIndex);
      const name = safeName.substring(0, MAX_FILENAME_LENGTH - ext.length);
      safeName = name + ext;
    } else {
      safeName = safeName.substring(0, MAX_FILENAME_LENGTH);
    }
  }
  return safeName || 'download.txt';
};

export const downloadOutput = (content: string, filename: string): void => {
  const safeFilename = sanitizeFilename(filename);
  const blob = new Blob([content], { type: 'text/plain; charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = safeFilename;
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

// 复制到剪贴板
export const copyToClipboard = async (content: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(content);
    return true;
  } catch (err) {
    logger.error('Failed to copy:', err);
    return false;
  }
};

// 从URL获取内容（带超时与体积上限控制）
// 说明：浏览器 CSP 的 connect-src 决定了哪些域名可被 fetch。
// 若目标域名被 CSP 拦截，浏览器会抛出 TypeError（"Failed to fetch"），
// 这里会将其归类为"网络/CSP 拦截"错误，便于给用户可读的提示。
export const fetchFromUrl = async (url: string, timeout = 10000, signal?: AbortSignal): Promise<string> => {
  // 同源静态相对路径（如内置数据 /domains.txt）同样允许，协议相对 '//host' 仍被排除
  if (!isSameOriginPath(url) && !isValidHttpUrl(url)) {
    throw new Error(`无效的 URL（仅支持 http/https，且长度 ≤ ${MAX_URL_LENGTH}）：${url}`);
  }
  if (signal?.aborted) throw new Error('请求已取消');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  const onExternalAbort = () => controller.abort();
  signal?.addEventListener('abort', onExternalAbort, { once: true });

  try {
    const response = await fetch(url, { signal: controller.signal });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}${response.statusText ? ' ' + response.statusText : ''}`);
    }
    // 超时必须覆盖响应体读取全程：慢速/卡死的流式响应若只在 headers 阶段清 timer，
    // 后续 reader.read() 可无限等待，调用方的加载态永不结束（阻塞性缺陷）
    return await readBodyWithSizeLimit(response, MAX_RESPONSE_SIZE);
  } catch (error) {
    // 调用方主动取消：与超时区分，交由上层按过期请求丢弃
    if (signal?.aborted) throw new Error('请求已取消');
    // 跨 realm 的 DOMException（iframe / Worker / vm）不满足 instanceof Error，按 name 判定
    if (error && typeof error === 'object' && 'name' in error && error.name === 'AbortError') {
      throw new Error(`请求超时（>${Math.round(timeout / 1000)}s）`);
    }
    // fetch 在网络失败 / CORS / CSP 拦截时统一抛 TypeError
    if (error instanceof TypeError) {
      throw new Error('网络请求失败：可能是网络不可用、目标站点未开启 CORS，或被内容安全策略(CSP)拦截');
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onExternalAbort);
  }
};

// 从多个URL并发获取内容（带超时与体积上限控制）
export interface FetchUrlsResult {
  content: string;
  failedUrls: { url: string; error: string }[];
}

// 多 URL 合并后的总体积上限（50MB）：单 URL 已有 10MB 护栏，但 N 个 URL 累加
// 仍可能耗尽标签页内存（20 个 URL × 10MB = 200MB），需设置总量上限（T-P2-06）
const MAX_TOTAL_SIZE = 50 * 1024 * 1024;

// 每批并发数：v3.20.1 将全量 Promise.allSettled 改为分批，批间检查累计体积，
// 避免 N×10MB 内容同时驻留内存（诊断 P2：20×10MB≈200MB 峰值 OOM 风险）。
const URL_BATCH_SIZE = 5;

export const fetchFromUrls = async (
  urls: string[],
  timeout = 10000,
  signal?: AbortSignal
): Promise<FetchUrlsResult> => {
  const failedUrls: { url: string; error: string }[] = [];
  let allContent = '';
  let totalSize = 0;
  // 每批独立并发，批间检查总量；超限后剩余 URL 直接记为失败，不再发起请求
  for (let start = 0; start < urls.length; start += URL_BATCH_SIZE) {
    // 外部取消后不再发起后续批次，剩余 URL 直接记失败
    if (signal?.aborted) {
      urls.slice(start).forEach((url) => failedUrls.push({ url, error: '请求已取消' }));
      break;
    }
    const batch = urls.slice(start, start + URL_BATCH_SIZE);
    const results = await Promise.allSettled(batch.map((url) => fetchFromUrl(url, timeout, signal)));
    for (let i = 0; i < batch.length; i++) {
      const url = batch[i];
      const result = results[i];
      if (totalSize >= MAX_TOTAL_SIZE) {
        failedUrls.push({ url, error: `累计体积超过上限（${Math.round(MAX_TOTAL_SIZE / 1024 / 1024)}MB），已跳过` });
        continue;
      }
      if (result.status === 'fulfilled') {
        const size = new TextEncoder().encode(result.value).length;
        if (totalSize + size > MAX_TOTAL_SIZE) {
          failedUrls.push({ url, error: `累计体积超过上限（${Math.round(MAX_TOTAL_SIZE / 1024 / 1024)}MB），已跳过` });
          continue;
        }
        totalSize += size;
        allContent += result.value + '\n';
      } else {
        failedUrls.push({ url, error: result.reason instanceof Error ? result.reason.message : 'Unknown error' });
      }
    }
  }
  return { content: allContent, failedUrls };
};
