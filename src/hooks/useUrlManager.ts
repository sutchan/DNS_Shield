// src/hooks/useUrlManager.ts v3.23.33
import { useState, useCallback, useEffect, useRef } from 'react';
import { fetchFromUrls, type FetchUrlsResult } from '../browser/fileUtils';
import { fetchWithCache } from '../utils/cachedFetch';
import { generateLineNumbers } from './useLineNumbers';
import { config, presetMirrors, type PresetName } from '../config/index';
import { ALLOWED_FETCH_HOSTS } from '../config/fetchHosts';
import { isAllowedFetchUrl, isSameOriginPath } from '../utils/fetchGuards';
import { useLoading, throwIfAborted } from './useLoading';

// 客户端可请求的 URL：同源相对路径（内置 /domains.txt）或 https host 白名单
const isAllowedClientUrl = (url: string): boolean =>
  isSameOriginPath(url) || isAllowedFetchUrl(url, ALLOWED_FETCH_HOSTS);

export const useUrlManager = (
  setSourceInput: (value: string) => void,
  parseSourceData: (text?: string) => void,
  showToast: (key: string, params?: { [key: string]: string | number }) => void,
  lineNumbersRef: React.RefObject<HTMLDivElement | null>
) => {
  const [urls, setUrls] = useState<string[]>([]);
  const [activePreset, setActivePreset] = useState('builtin');
  // 受控 URL 输入框状态：避免非受控 defaultValue 导致清空/回显不同步
  const [urlInput, setUrlInput] = useState(config.domainsUrl);

  const { isLoading, withLoading } = useLoading(showToast);

  // 在途请求控制器（v3.23.31）：新请求取消上一次请求，卸载时同样取消
  const abortRef = useRef<AbortController | null>(null);
  const beginRequest = useCallback((): AbortSignal => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    return controller.signal;
  }, []);
  useEffect(() => () => abortRef.current?.abort(), []);

  // URL 验证函数（从受控状态读取）
  const validateUrlInput = useCallback((): { isValid: boolean; url?: string } => {
    const url = urlInput.trim();
    if (!url) {
      showToast('urlEnter');
      return { isValid: false };
    }
    // T-AUD-M02：自定义 URL 复用服务端聚合脚本同一套 host 白名单判定，
    // 非 https 或不在白名单内的 host 一律拒绝，并复用既有 invalidUrl 提示。
    if (!isAllowedClientUrl(url)) {
      showToast('invalidUrl');
      return { isValid: false };
    }
    return { isValid: true, url };
  }, [urlInput, showToast]);

  // 加载预设（多镜像降级：主源失败时自动尝试后续镜像）
  const loadPreset = useCallback(async (preset: string) => {
    // v3.20.1：高亮仅在加载成功后落地，避免预设失败时界面状态与实际数据源不符
    await withLoading<string>({
      fetchFn: async () => {
        const mirrors = presetMirrors[preset as PresetName];
        if (!mirrors) {
          throw new Error('Preset not found');
        }
        const signal = beginRequest();
        // 依次尝试各镜像（带 ETag 增量缓存与离线兜底），返回第一个成功获取的文本内容
        for (const url of mirrors) {
          const text = await fetchWithCache(url, { signal });
          throwIfAborted(signal);
          if (text && text.trim()) {
            return text;
          }
        }
        throw new Error('All preset mirrors failed');
      },
      onSuccess: (content: string) => {
        setActivePreset(preset);
        setSourceInput(content);
        parseSourceData(content);
        generateLineNumbers(content, lineNumbersRef);
      },
      errorContext: `loadPreset(${preset})`,
      successToast: { key: 'presetLoaded', params: { preset } },
      errorToast: { key: 'presetFailed' }
    });
  }, [setSourceInput, parseSourceData, lineNumbersRef, withLoading, beginRequest]);

  // 从 URL 获取域名（带 URL 验证）
  const fetchFromUrl = useCallback(async () => {
    await withLoading<string>({
      beforeLoad: () => {
        const { isValid } = validateUrlInput();
        return isValid;
      },
      fetchFn: async () => {
        // beforeLoad 已校验通过，直接取受控值，避免二次校验重复 toast
        const url = urlInput.trim();
        if (!url) {
          throw new Error('URL not provided');
        }
        const signal = beginRequest();
        // 走 ETag 增量缓存：内容未变时复用本地缓存，离线时亦可加载
        const text = await fetchWithCache(url, { signal });
        throwIfAborted(signal);
        if (!text || !text.trim()) {
          throw new Error('Empty response');
        }
        return text;
      },
      onSuccess: (content: string) => {
        setSourceInput(content);
        parseSourceData(content);
        generateLineNumbers(content, lineNumbersRef);
      },
      errorContext: 'fetchFromUrl',
      successToast: { key: 'domainsFetched' },
      errorToast: { key: 'fetchFailed' }
    });
  }, [urlInput, validateUrlInput, setSourceInput, parseSourceData, lineNumbersRef, withLoading, beginRequest]);

  // 添加 URL（带 URL 验证）
  const addUrl = useCallback(() => {
    const { isValid, url } = validateUrlInput();
    if (!isValid || !url) {
      return;
    }

    // 同一 URL 重复添加会产生重复下载批次（多 URL 抓取时白耗带宽），此处去重
    setUrls((prev: string[]) => (prev.includes(url) ? prev : [...prev, url]));
    setUrlInput('');
    showToast('urlAdded');
  }, [validateUrlInput, setUrls, setUrlInput, showToast]);

  // 排序 URLs
  const sortUrls = useCallback(() => {
    setUrls((prev: string[]) => [...prev].sort());
    showToast('urlsSorted');
  }, [setUrls, showToast]);

  // 获取全部 URLs（仅处理有效的 HTTP/HTTPS URLs）
  const fetchAllUrls = useCallback(async () => {
    const validUrls = urls.filter(isAllowedClientUrl);

    if (validUrls.length === 0) {
      showToast('invalidUrl');
      return;
    }

    if (validUrls.length < urls.length) {
      showToast('invalidUrlsFiltered', { count: urls.length - validUrls.length });
    }

    await withLoading<FetchUrlsResult>({
      beforeLoad: () => true,
      loadingToast: { key: 'loading' },
      fetchFn: async () => {
        const signal = beginRequest();
        const result = await fetchFromUrls(validUrls, 10000, signal);
        // 已取消（被新请求接管或卸载）：不再弹部分失败/全部失败提示
        throwIfAborted(signal);
        if (result.failedUrls.length > 0) {
          const failedCount = result.failedUrls.length;
          showToast('invalidUrlsFiltered', { count: failedCount });
        }
        // 全部 URL 失败：抛出错误走失败分支，避免仍弹出「获取成功」（T-P2-11）
        if (result.content.trim() === '' && result.failedUrls.length >= validUrls.length) {
          throw new Error('All URL fetches failed');
        }
        return result;
      },
      onSuccess: (result: FetchUrlsResult) => {
        setSourceInput(result.content);
        parseSourceData(result.content);
        generateLineNumbers(result.content, lineNumbersRef);
      },
      errorContext: 'fetchAllUrls',
      successToast: { key: 'urlsFetched' },
      errorToast: { key: 'fetchFailed' }
    });
  }, [urls, setSourceInput, parseSourceData, lineNumbersRef, withLoading, showToast, beginRequest]);

  return {
    urls,
    isLoading,
    activePreset,
    urlInput,
    setUrlInput,
    loadPreset,
    fetchFromUrl,
    addUrl,
    sortUrls,
    fetchAllUrls,
    setUrls
  };
};
