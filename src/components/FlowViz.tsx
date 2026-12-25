// src/components/FlowViz.tsx v3.23.24
// 首屏 Hero 区：信息布局（kicker / 标题 / 描述 / CTA + 快速入门三步）。
// 视觉方向「信号控制台」：Hero 为深墨色仪表顶罩（样式见 src/styles/hero.css），
//   主 CTA 浅色实底、次 CTA 透底描边；快速入门为细线列表（等宽序号）。
// v3.19.1：快速入门标题 h3 → h2（消除 h1→h3 跳级），id="howto" 对齐 JSON-LD HowTo 锚点；
//   section 去掉与唯一 h1 重复的 aria-label。
'use client';
import * as React from 'react';
import { ArrowDown, Settings2 } from 'lucide-react';
import { useT } from '../context/AppContext';
import { Button } from './ui/Button';

interface FlowVizProps {
  // Hero CTA 回调（对齐原型 ctaStart / ctaSettings）
  onStart?: () => void;
  onToggleSettings?: () => void;
}

/** 快速入门步骤：点击后滚动并聚焦对应控件，让静态引导真正可操作（T-UI-08） */
const focusTarget = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.focus({ preventScroll: true });
};

/** 首屏 Hero 区：文案 + CTA + 快速入门（不含数据可视化面板） */
const FlowViz: React.FC<FlowVizProps> = React.memo(function FlowViz({ onStart, onToggleSettings }) {
  const t = useT();

  return (
    <section className="hero" id="hero">
      <div className="hero-inner" id="hero-inner">
        <div className="hero-copy" id="hero-copy">
          <span className="hero-kicker" id="hero-kicker">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5l-8-3z" /></svg>
            <span id="hero-kicker-txt">{t.heroKicker}</span>
          </span>
          <h1 className="hero-title" id="hero-title">{t.heroTitle}</h1>
          <p className="hero-desc" id="hero-desc">{t.heroDesc}</p>

          <div className="hero-cta" id="hero-cta">
            <Button
              type="button"
              variant="default"
              onClick={onStart}
              id="cta-start"
              className="font-semibold hero-cta-start"
            >
              <ArrowDown className="h-4 w-4 mr-1.5" strokeWidth={2} aria-hidden="true" />
              {t.ctaStart}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onToggleSettings}
              id="cta-settings"
              className="hero-cta-settings"
            >
              <Settings2 className="h-4 w-4 mr-1.5" strokeWidth={1.8} aria-hidden="true" />
              {t.ctaSettings}
            </Button>
          </div>
        </div>

        <div className="quickstart" id="quickstart-panel" aria-label={t.usageTitle}>
          <h2 className="usage-guide-title" id="howto">{t.usageTitle}</h2>
          <div className="usage-steps" id="usage-steps">
            <a
              className="usage-step"
              href="#source-editor"
              onClick={(e) => { e.preventDefault(); focusTarget('source-editor'); }}
            >
              <span className="step-number" aria-hidden="true">1</span>
              <div className="step-content" id="step-content-1">
                <span className="step-title">{t.step1t}</span>
                <span className="step-desc">{t.step1d}</span>
              </div>
            </a>
            <a
              className="usage-step"
              href="#output-format-select-btn"
              onClick={(e) => { e.preventDefault(); focusTarget('output-format-select-btn'); }}
            >
              <span className="step-number" aria-hidden="true">2</span>
              <div className="step-content" id="step-content-2">
                <span className="step-title">{t.step2t}</span>
                <span className="step-desc">{t.step2d}</span>
              </div>
            </a>
            <a
              className="usage-step"
              href="#download-btn"
              onClick={(e) => { e.preventDefault(); focusTarget('download-btn'); }}
            >
              <span className="step-number" aria-hidden="true">3</span>
              <div className="step-content" id="step-content-3">
                <span className="step-title">{t.step3t}</span>
                <span className="step-desc">{t.step3d}</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

export default FlowViz;
