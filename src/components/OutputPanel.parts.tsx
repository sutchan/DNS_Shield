// src/components/OutputPanel.parts.tsx v3.23.24
// OutputPanel 的纯展示子组件：预览统计条、工具栏与操作按钮。
// 格式切换控件已抽离至 OutputPanel.formatSelect.tsx（单一「格式」下拉），此处仅 re-export 保持导出契约。
// 派生逻辑（格式标签映射 / 可见格式计算）已抽离至 OutputPanel.derived.ts。
// v3.17.2 移除工具栏设置按钮：设置面板保留 Header 入口（#settings-btn），避免双入口冗余。

import type { FC, ReactNode } from 'react';
import { Button } from './ui/Button';
import { SearchCheck, Terminal, RefreshCw, Download, Copy } from 'lucide-react';
import { FormatType } from '../types';
import type { Translation } from '../types/translation';

export type { FormatSelectProps } from './OutputPanel.formatSelect';
export { FormatSelect } from './OutputPanel.formatSelect';

interface PreviewStatsProps {
  currentFormat: FormatType;
  formatLabel: Record<FormatType, string>;
  ruleLines: number;
  domainTotal: number;
  formatCount: number;
  t: {
    psFormat: string;
    psLines: string;
    psDomains: string;
    psFormats: string;
  };
}

// 输出预览统计条：当前格式 / 规则行数 / 域名总数 / 可见格式数
// 读数带布局为「值在上、标签在下」的 4 格细线栅格（样式见 src/styles/output.css）
export const PreviewStats: FC<PreviewStatsProps> = ({
  currentFormat,
  formatLabel,
  ruleLines,
  domainTotal,
  formatCount,
  t,
}) => (
  <div className="preview-stats" id="preview-stats" aria-live="polite">
    <span className="preview-stat">
      <span className="preview-stat-value">{formatLabel[currentFormat]}</span>
      <span className="preview-stat-label">{t.psFormat}</span>
    </span>
    <span className="preview-stat">
      <span className="preview-stat-value">{ruleLines}</span>
      <span className="preview-stat-label">{t.psLines}</span>
    </span>
    <span className="preview-stat">
      <span className="preview-stat-value">{domainTotal}</span>
      <span className="preview-stat-label">{t.psDomains}</span>
    </span>
    <span className="preview-stat">
      <span className="preview-stat-value">{formatCount}</span>
      <span className="preview-stat-label">{t.psFormats}</span>
    </span>
  </div>
);

interface OutputToolbarProps {
  t: Translation;
  onOpenRuleTester: () => void;
  onOpenScriptGen: () => void;
  /** 工具栏左侧插槽：格式切换下拉（保持与 v3.10.0 一致的 DOM 顺序） */
  children?: ReactNode;
}

// 输出面板顶部工具栏：格式切换下拉 + 规则测试 / 路由器脚本两个图标按钮。
// 设置入口保留在 Header（#settings-btn），工具栏不再重复（v3.17.2 起）。
// 布局：格式区（output-format-slot）可压缩；图标按钮区（output-tool-actions）
// 固定不收缩且置于上层，避免左侧控件溢出覆盖按钮（v3.15.4 起）。
export const OutputToolbar: FC<OutputToolbarProps> = ({
  t,
  onOpenRuleTester,
  onOpenScriptGen,
  children,
}) => (
  <div className="output-toolbar flex items-center gap-1.5" id="output-toolbar">
    <div className="output-format-slot flex-1 min-w-0 flex items-center" id="output-format-slot">{children}</div>
    <div className="output-tool-actions flex items-center gap-1.5 flex-shrink-0" id="output-tool-actions">
      <Button
        type="button"
        variant={'outline' as const}
        size={'icon' as const}
        onClick={onOpenRuleTester}
        title={t.ruleTesterTitle}
        id="rule-tester-toggle-btn"
        aria-label={t.ruleTesterTitle}
      >
        <SearchCheck className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      </Button>
      <Button
        type="button"
        variant={'outline' as const}
        size={'icon' as const}
        onClick={onOpenScriptGen}
        title={t.routerScriptTitle}
        id="router-script-toggle-btn"
        aria-label={t.routerScriptTitle}
      >
        <Terminal className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
      </Button>
    </div>
  </div>
);

interface OutputActionsProps {
  t: Translation;
  /** 无产物时禁用导出类动作（下载 / 复制），避免空内容静默失败 */
  hasOutput?: boolean;
  onGenerate: () => void;
  onDownload: () => void;
  onCopy: () => void;
}

// 输出面板底部操作按钮：刷新预览 / 复制 / 下载（主操作置最右）。
export const OutputActions: FC<OutputActionsProps> = ({
  t,
  hasOutput = true,
  onGenerate,
  onDownload,
  onCopy,
}) => (
  <div className="flex flex-wrap gap-2 justify-end mt-auto" id="output-actions" role="group" aria-label={t.outputActionsAria}>
    {/* 主「生成规则」按钮固定在输入区 #parse-btn；此处仅刷新当前格式预览，
        避免两个同名主按钮造成主次不清（T-UI-06）。 */}
    <Button type="button" variant={'outline' as const} onClick={onGenerate} id="generate-rules-btn">
      <RefreshCw className="h-4 w-4 mr-1" strokeWidth={1.8} aria-hidden="true" />
      {t.refreshPreview}
    </Button>
    <Button type="button" variant={'outline' as const} onClick={onCopy} id="copy-btn" disabled={!hasOutput}>
      <Copy className="h-4 w-4 mr-1" strokeWidth={1.8} aria-hidden="true" />
      {t.copyBtn}
    </Button>
    <Button type="button" variant={'default' as const} onClick={onDownload} id="download-btn" disabled={!hasOutput}>
      <Download className="h-4 w-4 mr-1" strokeWidth={1.8} aria-hidden="true" />
      {t.downloadBtn}
    </Button>
  </div>
);
