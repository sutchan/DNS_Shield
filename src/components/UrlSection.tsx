// src/components/UrlSection.tsx v3.20.1
// URL 导入区域组件 —— 从 InputPanel 拆分
// DOM id 统一为 kebab-case 语义命名（url-input / url-list）。
// v3.20.1：折叠时给容器加 inert，阻止 Tab 进入不可见控件（诊断 P1-8 幽灵焦点）。
// v3.20.2：React 18 运行时不把 inert 当布尔属性（类型仅存在于 experimental.d.ts），
// 传 true 触发 "Received `true` for a non-boolean attribute" 警告；改传空字符串
// （HTML 语义等价、React 18/19 均正确渲染为 inert=""），并用局部类型声明保持 tsc 通过。
'use client';
import * as React from 'react';
import { X, Link, ExternalLink } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { Translation } from '../types';
import { useT } from '../context/AppContext';

// React 18 的 HTMLAttributes 未声明 inert（只有 experimental.d.ts 有且为 boolean，
// 与运行时冲突）；此处按 DOM 语义声明为可选字符串，'' = 生效，undefined = 未设置。
type InertDivProps = React.HTMLAttributes<HTMLDivElement> & { inert?: string };

interface UrlSectionProps {
  isCollapsed: boolean;
  urls: string[];
  urlInput: string;
  setUrlInput: (value: string) => void;
  fetchFromUrl: () => void;
  addUrl: () => void;
  sortUrls: () => void;
  fetchAllUrls: () => void;
  setUrls: (urls: string[]) => void;
  isLoading: boolean;
}

const PRESETS = ['builtin', 'adguard', 'easylist', 'neohosts'] as const;

// 预设标识符到翻译键的映射（config 用 'builtin'，Translation 接口用 'builtinAd'）
const PRESET_LABEL_KEY: Record<typeof PRESETS[number], keyof Translation> = {
  builtin: 'builtinAd',
  adguard: 'adguard',
  easylist: 'easylist',
  neohosts: 'neohosts',
};

interface PresetTagsProps {
  activePreset: string;
  loadPreset: (preset: string) => void;
}

export const PresetTags: React.FC<PresetTagsProps> = ({
  activePreset,
  loadPreset,
}) => {
  const t = useT();
  return (
    <div className="preset-section" id="preset-section">
      <div className="preset-tags" role="group" aria-label={t.presetLabel} id="preset-tags">
        {PRESETS.map((preset) => (
          <Badge
            key={preset}
            id={`preset-tag-${preset}`}
            variant={activePreset === preset ? 'default' : 'outline'}
            className="preset-tag cursor-pointer"
            onClick={() => loadPreset(preset)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') loadPreset(preset); }}
            aria-pressed={activePreset === preset}
          >
            {t[PRESET_LABEL_KEY[preset]] as string}
          </Badge>
        ))}
      </div>
    </div>
  );
};

const UrlSection: React.FC<UrlSectionProps> = ({
  isCollapsed,
  urls,
  urlInput,
  setUrlInput,
  fetchFromUrl,
  addUrl,
  sortUrls,
  fetchAllUrls,
  setUrls,
  isLoading,
}) => {
  const t = useT();
  // React 18：inert="" 等价于原生 inert 布尔属性生效；false 时传 undefined 移除属性。
  const inertProps = { inert: isCollapsed ? '' : undefined } as InertDivProps;
  return (
    <div
      {...inertProps}
      className={`url-section ${isCollapsed ? 'collapsed' : ''}`}
      id="url-section"
      aria-hidden={isCollapsed}
    >
      <div
        className={`loading-bar ${isLoading ? 'active' : ''}`}
        id="url-loading"
        role="progressbar"
        aria-hidden={!isLoading}
      >
        <div className="loading-bar-fill" id="url-loading-fill" />
      </div>
      <div className="url-input-row" id="url-input-row">
        <label htmlFor="url-input" className="sr-only">{t.urlPlaceholder}</label>
        <Input
          type="text"
          id="url-input"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder={t.urlPlaceholder}
          aria-describedby="url-help"
          className="url-input"
        />
        <Button type="button" variant="default" size="sm" onClick={fetchFromUrl} id="fetch-url-btn" aria-describedby="url-help">
          <ExternalLink className="h-3.5 w-3.5 mr-1" strokeWidth={1.8} aria-hidden="true" />
          {t.fetchBtn}
        </Button>
      </div>
      <div id="url-help" className="sr-only">{t.urlHelp}</div>

      {/* URL 操作按钮 */}
      <div className="url-actions" id="url-actions" role="group" aria-label={t.urlActionsAria}>
        <Button type="button" variant="outline" size="sm" onClick={addUrl} id="add-url-btn">{t.addUrl}</Button>
        <Button type="button" variant="outline" size="sm" onClick={sortUrls} id="sort-urls-btn">{t.sortUrlBtn}</Button>
        <Button type="button" variant="outline" size="sm" onClick={fetchAllUrls} id="fetch-all-urls-btn">{t.fetchAllUrls}</Button>
      </div>

      {/* URL 列表 */}
      <div className="url-list" id="url-list" role="list" aria-label={t.urlListAria}>
        {urls.length > 0 && urls.map((url: string, index: number) => (
            <div key={`${url}:${index}`} className="url-item" id={`url-item-${index}`} role="listitem">
              <Link className="url-item-icon h-3.5 w-3.5 text-muted-foreground" strokeWidth={1.8} aria-hidden="true" />
              <span className="url-item-text">{url}</span>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="url-remove-btn"
                id={`url-remove-btn-${index}`}
                onClick={() => setUrls(urls.filter((_: string, i: number) => i !== index))}
                aria-label={t.removeUrlAria.replace('{url}', url)}
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </Button>
            </div>
          ))}
      </div>
    </div>
  );
};

export default UrlSection;




