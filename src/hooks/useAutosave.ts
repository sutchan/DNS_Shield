// src/hooks/useAutosave.ts v3.23.34
// 自动保存编排：挂载时恢复本地草稿（IndexedDB 优先，localStorage 降级），
// 并按固定间隔持久化当前输入。存储读写细节见 autosaveStorage / utils/idb。
// v3.23.31：pagehide / visibilitychange(hidden) 时立即落盘，避免关闭页面丢失一个间隔内的编辑。
// v3.23.32：仅持久化用户真实编辑过的内容；预设/URL 等远程拉取的清单不写草稿，
//            避免下次打开时草稿覆盖内置 /domains.txt（表现为「内置数据」却显示上游大列表）。
// v3.23.34：预设/URL 导入已接管编辑器（sourceReplacedRef）时放弃在途草稿恢复。

'use client';
import { useEffect, type MutableRefObject, type RefObject } from 'react';
import { logger } from '../utils/logger';
import { generateLineNumbers } from './useLineNumbers';
import { readAutosave, readAutosaveTime, writeAutosave } from '../browser/autosaveStorage';

/** 自动保存间隔（毫秒） */
const AUTOSAVE_INTERVAL_MS = 30000;

type ToastFn = (key: string, params?: { [key: string]: string | number }) => void;

interface UseAutosaveParams {
  sourceInputRef: MutableRefObject<string>;
  setSourceInput: (value: string) => void;
  parseSourceData: (text?: string) => void;
  lineNumbersRef: RefObject<HTMLDivElement | null>;
  showToastRef: MutableRefObject<ToastFn>;
  restoredRef: MutableRefObject<boolean>;
  /** 用户真实编辑标记（远端自动填充也走 setSourceInput，不能据 ref 内容判占用） */
  userEditedRef: MutableRefObject<boolean>;
  /** 预设/URL 导入已接管编辑器（在途草稿恢复须放弃，避免覆盖刚导入的内容） */
  sourceReplacedRef: MutableRefObject<boolean>;
}

export const useAutosave = ({
  sourceInputRef,
  setSourceInput,
  parseSourceData,
  lineNumbersRef,
  showToastRef,
  restoredRef,
  userEditedRef,
  sourceReplacedRef,
}: UseAutosaveParams) => {
  // 恢复自动保存内容：仅在挂载时执行一次，避免清空后又被覆盖
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (restoredRef.current) return; // 严格单次守卫（StrictMode 双调用亦只执行一次）
    void (async () => {
      const autosave = await readAutosave();
      if (!autosave || !autosave.trim()) return;
      // T-AUD-L05：await readAutosave() 期间用户可能已开始输入。二次检查仅看
      // userEditedRef（真实编辑），不能用 sourceInputRef 内容——远端先落地也会
      // 填充它，那样会破坏「草稿优先于远端」（T-P1-11）契约。
      if (restoredRef.current || userEditedRef.current || sourceReplacedRef.current) return;
      // 草稿优先：本地自动保存始终优先于远端默认清单。
      // 旧逻辑在「远端先落地」时直接放弃草稿，会造成用户编辑丢失；
      // 现改为无条件恢复草稿，远端加载完成后再由 restoredRef 判定放弃远端内容。
      setSourceInput(autosave);
      parseSourceData(autosave);
      generateLineNumbers(autosave, lineNumbersRef);
      restoredRef.current = true;
      const autoSaveTime = await readAutosaveTime();
      if (autoSaveTime) {
        const timeAgo = Math.floor((Date.now() - autoSaveTime) / 60000);
        if (timeAgo > 0) {
          showToastRef.current('autosaveRestored', { time: timeAgo });
        }
      }
    })().catch((error) => logger.error('Error restoring autosave:', error));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 定时持久化 + 页面隐藏时立即落盘：仅创建一次，通过 ref 读取最新输入
  useEffect(() => {
    if (typeof window === 'undefined') return;
    let writing = false;
    // notifyFailure：定时保存失败必须让用户知道（>5MB 且 IndexedDB 不可用时草稿会丢失，T-AUD-H04）；
    // 页面隐藏期间不弹 toast（用户已离开当前视图），只记录日志
    const persist = (notifyFailure: boolean) => {
      // userEditedRef 为真实编辑标记：仅用户手动输入/改动的草稿才持久化，
      // 预设/URL 拉取的清单不落草稿，避免刷新后被当成草稿优先恢复
      if (writing || !userEditedRef.current || !sourceInputRef.current.trim()) return;
      writing = true;
      void writeAutosave(sourceInputRef.current)
        .then((result) => {
          if (!result.ok) {
            logger.warn('Autosave failed:', result.reason);
            if (notifyFailure) showToastRef.current('autosaveFailed');
          }
        })
        .finally(() => {
          writing = false;
        });
    };
    const timer = setInterval(() => persist(true), AUTOSAVE_INTERVAL_MS);
    const onPageHide = () => persist(false);
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') persist(false);
    };
    window.addEventListener('pagehide', onPageHide);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      clearInterval(timer);
      window.removeEventListener('pagehide', onPageHide);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [sourceInputRef, showToastRef, userEditedRef]);
};
