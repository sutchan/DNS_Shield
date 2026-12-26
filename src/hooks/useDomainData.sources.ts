// src/hooks/useDomainData.sources.ts v3.23.34
// 从 useDomainData.ts 拆出的数据源加载编排（T-REFACTOR-01）。
// 默认直接加载站点自带内置数据 public/domains.txt（同源 /domains.txt），
// 仅在 NEXT_PUBLIC_DOMAINS_URL 覆写为外部源时保留「外部源优先、同源兜底」行为。
import { useCallback, useEffect, useState } from 'react';
import type * as React from 'react';
import { fetchWithCache } from '../utils/cachedFetch';
import { generateLineNumbers } from './useLineNumbers';
import { config, SAME_ORIGIN_DOMAINS_URL } from '../config';
import { logger } from '../utils/logger';
import { isValidAutosave } from '../browser/autosaveStorage';

type ShowToast = (key: string, params?: { [key: string]: string | number }) => void;

interface DomainSourceArgs {
  setSourceInput: React.Dispatch<React.SetStateAction<string>>;
  parseSourceData: (text?: string) => void;
  lineNumbersRef: React.RefObject<HTMLDivElement | null>;
  autosaveRestoredRef: React.MutableRefObject<boolean>;
  userEditedRef: React.MutableRefObject<boolean>;
  sourceReplacedRef: React.MutableRefObject<boolean>;
  showToastRef: React.MutableRefObject<ShowToast>;
}

export const useDomainSources = ({
  setSourceInput,
  parseSourceData,
  lineNumbersRef,
  autosaveRestoredRef,
  userEditedRef,
  sourceReplacedRef,
  showToastRef,
}: DomainSourceArgs) => {
  // 首次渲染即为加载中：首屏先渲染加载态，避免统计与编辑器先显示 0 / 空再跳变（v3.23.14）
  const [isLoading, setIsLoading] = useState(true);

  const loadLocalDomains = useCallback(async (text: string) => {
    if (!isValidAutosave(text)) return false;
    if (text.trim()) {
      setSourceInput(text);
      parseSourceData(text);
      generateLineNumbers(text, lineNumbersRef);
      return true;
    }
    return false;
  }, [parseSourceData, setSourceInput, lineNumbersRef]);

  const loadDomainData = useCallback(async () => {
    setIsLoading(true);
    try {
      // 内置数据默认即同源 /domains.txt（对应 public/domains.txt）；
      // 环境变量覆写为外部源时，失败/空白再回退同源兜底，避免对同一地址重复拉取。
      const primary = await fetchWithCache(config.domainsUrl);
      // 每次 await 后都需复核：草稿恢复、用户真实编辑/清空或预设导入优先于远端结果
      if (autosaveRestoredRef.current || userEditedRef.current || sourceReplacedRef.current) return;
      if (primary && primary.trim()) {
        await loadLocalDomains(primary);
        return;
      }
      if (config.domainsUrl !== SAME_ORIGIN_DOMAINS_URL) {
        const local = await fetchWithCache(SAME_ORIGIN_DOMAINS_URL);
        if (userEditedRef.current || sourceReplacedRef.current) return;
        if (local && local.trim()) {
          await loadLocalDomains(local);
          return;
        }
      }
      if (userEditedRef.current || sourceReplacedRef.current) return;
      logger.warn('Could not load any domains source (remote and local both empty).');
      showToastRef.current('domainsLoadFailed');
    } catch (error) {
      logger.warn('Could not load domains.txt:', error);
      showToastRef.current('domainsLoadFailed');
    } finally {
      setIsLoading(false);
    }
  }, [loadLocalDomains, autosaveRestoredRef, userEditedRef, sourceReplacedRef, showToastRef]);

  useEffect(() => {
    // 异步数据获取：loadDomainData 内所有 setState 都发生在 await 之后，
    // 不会造成同步级联渲染；规则对 Promise 边界无法判定。
    // eslint-disable-next-line react-hooks/set-state-in-effect -- setState 在 await 之后
    loadDomainData();
  }, [loadDomainData]);

  return { isLoading };
};
