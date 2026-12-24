// src/hooks/useRules.ts v3.23.0
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { computeEffectiveStats } from '../utils/rulesGenerator';
import { generateSingleFormat } from '../utils/formatGenerators.single';
import { downloadOutput as downloadOutputUtil, copyToClipboard } from '../browser/fileUtils';
import { generateLineNumbers } from './useLineNumbers';
import { Settings, ParsedData, Translation, FormatType, Stats } from '../types';

// 判断解析结果是否含有可生成内容（含正则规则）
const hasRenderableData = (data: ParsedData): boolean =>
  data.domains.length > 0 ||
  data.whitelist.length > 0 ||
  data.customDns.length > 0 ||
  (data.regexRules?.length ?? 0) > 0;

export const useRules = (
  parsedData: ParsedData,
  settings: Settings,
  t: Translation,
  showToast: (key: string, params?: { [key: string]: string | number }) => void,
  onEffectiveStats?: (stats: Pick<Stats, 'blacklistCount' | 'whitelistCount' | 'validCount'>) => void
) => {
  // 惰性生成（T-P1-06）：仅持有当前格式的规则文本，不再一次性生成全部 12 种格式；
  // 下载/复制同样只消费当前格式文本，全量生成对 UI 与导出均无必要。
  // v3.23.0：规则文本是 parsedData + settings + t 的纯派生值，改为 useMemo 计算，
  // 不再经 setState 在 effect 中回写（消除渲染期副作用与二次渲染）。
  const [currentFormat, setCurrentFormat] = useState<FormatType>('dnsmasq');
  
  // 引用
  const outputPreviewRef = useRef<HTMLDivElement>(null);
  const outputLineNumbersRef = useRef<HTMLDivElement>(null);

  // 生成规则的核心纯计算（不含 toast），供派生与「重新生成」按钮共用。
  // 惰性生成（T-P1-06）：仅生成 currentFormat 对应文本，语义与全量生成逐字节一致
  // （由 formatGenerators.single.test.ts 断言保证）；直接复用上层解析出的 parsedData
  // （单一解析源，避免重复 parseSource，T-P1-05）。
  // 依赖 settings 与 t：设置项（IP/去通配/去重/白名单开关/项目名）与界面语言都会
  // 影响头部注释与规则正文，必须触发重新生成，否则预览与导出停留在旧口径（T-P1-13）。
  const currentOutput = useMemo(
    () =>
      hasRenderableData(parsedData)
        ? generateSingleFormat(
            currentFormat,
            parsedData.domains,
            parsedData.whitelist,
            parsedData.customDns,
            settings,
            t,
            parsedData.regexRules ?? []
          )
        : '',
    [currentFormat, parsedData, settings, t]
  );

  // 监听当前格式文本变化，更新输出行号（唯一一次 O(n) DOM 写入，T-PERF-02）
  useEffect(() => {
    generateLineNumbers(currentOutput, outputLineNumbersRef);
  }, [currentOutput]);

  // 同步「生效后的实际统计」到 UI：与本次派生的变换（去通配/去重/白名单剔除）完全一致，
  // 修复统计数字与实际导出结果不符的问题（#2）。放在提交阶段回调上层，避免渲染期副作用。
  useEffect(() => {
    if (hasRenderableData(parsedData)) {
      onEffectiveStats?.(computeEffectiveStats(parsedData, settings));
    }
  }, [parsedData, settings, onEffectiveStats]);

  // 生成规则（按钮触发）：输出已由 useMemo 保持最新，这里只负责用户可见反馈
  const generateRules = useCallback(() => {
    showToast('rulesGenerated');
  }, [showToast]);

  // 下载输出（直接使用当前格式文本，无需全量生成）
  const downloadOutput = useCallback(() => {
    const content = currentOutput;
    const filenameMap: Record<FormatType, keyof Settings> = {
      hosts: 'hostsFilename',
      dnsmasq: 'dnsmasqFilename',
      adguard: 'adguardFilename',
      whitelist: 'whitelistFilename',
      unbound: 'unboundFilename',
      pihole: 'piholeFilename',
      domains: 'domainsFilename',
      bind: 'bindFilename',
      smartdns: 'smartdnsFilename',
      mosdns: 'mosdnsFilename',
      clash: 'clashFilename',
      coredns: 'corednsFilename'
    };
    const filename = settings[filenameMap[currentFormat]] as string;
    downloadOutputUtil(content, filename);
    showToast('downloaded', { filename });
  }, [currentOutput, currentFormat, settings, showToast]);

  // 复制到剪贴板（直接使用当前格式文本，无需全量生成）
  const copyOutput = useCallback(async () => {
    try {
      const content = currentOutput;
      const success = await copyToClipboard(content);
      if (success) {
        showToast('copied');
      } else {
        showToast('copyFailed');
      }
    } catch {
      showToast('copyFailed');
    }
  }, [currentOutput, showToast]);

  // 设置格式
  const setFormat = useCallback((format: FormatType) => {
    setCurrentFormat(format);
  }, []);

  // 同步输出滚动
  const syncOutputScroll = useCallback(() => {
    if (outputPreviewRef.current && outputLineNumbersRef.current) {
      outputLineNumbersRef.current.scrollTop = outputPreviewRef.current.scrollTop;
    }
  }, []);

  return {
    currentOutput,
    currentFormat,
    outputPreviewRef,
    outputLineNumbersRef,
    generateRules,
    downloadOutput,
    copyOutput,
    setFormat,
    syncOutputScroll
  };
};
