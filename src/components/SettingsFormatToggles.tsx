// src/components/SettingsFormatToggles.tsx v3.23.28
// 输出格式开关网格（从 SettingsForm.tsx 按职责拆分，保持可见格式切换契约不变）。
'use client';
import * as React from 'react';
import { ALL_FORMATS } from '../types/formats';
import type { Settings, Translation } from '../types';

interface SettingsFormatTogglesProps {
  visibleFormats: Settings['visibleFormats'];
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
  t: Translation;
}

const SettingsFormatToggles: React.FC<SettingsFormatTogglesProps> = ({ visibleFormats, setSettings, t }) => (
  <div className="fmt-grid" id="settings-format-toggles">
    {ALL_FORMATS.map((fmt) => {
      const active = visibleFormats.length === 0 || visibleFormats.includes(fmt);
      return (
        <button
          type="button"
          key={fmt}
          className={`fmt-box ${active ? 'on' : ''}`}
          id={`settings-fmt-toggle-${fmt}`}
          aria-pressed={active}
          onClick={() => setSettings((prev) => {
            // 空数组双关「全部显示」：首次点击必须先物化全集，再移除当前项
            const set = new Set(prev.visibleFormats.length === 0 ? ALL_FORMATS : prev.visibleFormats);
            if (set.has(fmt)) set.delete(fmt);
            else set.add(fmt);
            return { ...prev, visibleFormats: Array.from(set) };
          })}
        >
          <span className="fmt-box-label">{t[`${fmt}Format` as keyof typeof t] as string}</span>
        </button>
      );
    })}
  </div>
);

export default SettingsFormatToggles;
