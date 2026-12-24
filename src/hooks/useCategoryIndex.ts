// src/hooks/useCategoryIndex.ts v3.22.14
// 分类索引加载：从 public/category-index.txt 拉取「<source> <domain>」索引并解析。
// 该文件由 scripts/generators/gen-format-files.mjs 随构建产物生成（真实上游命中按聚合源写入，
// 未命中任何上游的黑名单域名标 curated），并由 npm run check:category-index 门禁
// 保证覆盖全部黑名单域名（v3.22.13 起）。
// 索引缺失或拉取失败时静默降级为空索引，分类控件自动隐藏，不影响主流程。

import { useEffect, useState } from 'react';
import { parseCategoryIndex, type CategoryIndex } from '../utils/domainCategory';

export interface UseCategoryIndexResult {
  index: CategoryIndex;
  /** 索引是否可用（有真实数据） */
  available: boolean;
  loading: boolean;
}

/** 索引拉取超时：本地静态文件正常 <100ms，避免离线/网络挂起时 loading 永不结束 */
const INDEX_FETCH_TIMEOUT_MS = 10000;

export const useCategoryIndex = (): UseCategoryIndexResult => {
  const [index, setIndex] = useState<CategoryIndex>(new Map());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), INDEX_FETCH_TIMEOUT_MS);
    const load = async () => {
      try {
        const res = await fetch('/category-index.txt', { signal: controller.signal });
        // 索引缺失（未执行 build:formats 的自定义部署）是预期状态：直接降级为空索引，
        // 不再抛错——避免浏览器控制台的 404 资源噪音（功能不受影响）。
        if (!res.ok) {
          if (!cancelled) setIndex(new Map());
          return;
        }
        const text = await res.text();
        if (cancelled) return;
        setIndex(parseCategoryIndex(text));
      } catch {
        // 索引缺失、超时或拉取失败：分类功能不可用，但不阻断其他功能
        if (!cancelled) setIndex(new Map());
      } finally {
        clearTimeout(timer);
        if (!cancelled) setLoading(false);
      }
    };
    void load();
    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return { index, available: index.size > 0, loading };
};
