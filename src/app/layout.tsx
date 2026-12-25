// src/app/layout.tsx v3.23.26
// 字体策略：不使用 next/font/google。构建期它会请求 fonts.googleapis.com，
// EdgeOne / CI 等离线构建环境取不到 CSS 时，next/font loader 会抛 TypeError
// 导致 next build 失败；字体统一由 src/styles/tokens.css 的系统字体栈提供。
import type { ReactNode } from 'react';
// 全局样式：tokens.css 提供 design tokens（未分层，globals.css 之前加载），
// globals.css 提供 Tailwind 指令与基础层，其余样式按职责拆分到 src/styles/*.css。
// 导入顺序即级联顺序：layout → stats → input（URL/预设/分类）→ editor（编辑器/预览）
// → output（工具栏/读数带）→ settings（设置弹窗）→ footer → feedback → hero → seo。
import '../styles/tokens.css';
import './globals.css';
import '../styles/layout.css';
import '../styles/stats.css';
import '../styles/input.css';
import '../styles/editor.css';
import '../styles/output.css';
import '../styles/settings.css';
import '../styles/footer.css';
import '../styles/feedback.css';
import '../styles/hero.css';
import '../styles/seo.css';
import { metadata, viewport, jsonLd } from '../seo/site-meta';
import { APP_VERSION } from '../config/version';
import { LANGUAGE_CODE_PATTERN } from '../config/languages';
import { serializeJsonLd } from '../config/jsonld';
import GoogleAnalytics from '@/components/google-analytics';

export { metadata, viewport };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        {/* icon 与 manifest 由 metadata.icons / metadata.manifest 统一输出（v3.18.0 移除手写的重复 link） */}
        <meta name="version" content={APP_VERSION} />
      </head>
      <body id="app-body">
        {/* Google Analytics 4（gtag）唯一注入点：由 GoogleAnalytics 负责，含 anonymize_ip 与路由级 page_view */}
        <GoogleAnalytics />
        {/* 首屏本地化脚本：在 DOM 解析阶段即按 localStorage 设置 <html> 的 lang / dir / .dark，
            避免 16 语言站刷新后的语言声明错误、RTL 布局跳动与深色模式闪白（T-UI-01/02）。
            script-src 已在 next.config.js 的 CSP 中允许 'unsafe-inline'。 */}
        <script
          dangerouslySetInnerHTML={{ __html: `(function(){try{var d=document.documentElement,l=localStorage.getItem('lang')||'zh-cn';if(!/${LANGUAGE_CODE_PATTERN}/.test(l))l='zh-cn';d.lang=l;d.setAttribute('dir',l==='ar'?'rtl':'ltr');var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches)){d.classList.add('dark');}}catch(e){}})();` }}
        />
        {/* JSON-LD 放在 body 而非显式 <head>：历史上曾观测到 head 内内联 script 被框架
            hoist 后注入两份结构化数据（当时记为 React 19 行为，当前依赖实际为 React 18 /
            Next 14，见 package.json）。保留 body 位置以维持单一实例，避免陈旧版本断言。T-VER-02 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
        {/* v3.20.1：skip link 聚焦背景由 bg-white 改 bg-background + text-foreground，
            避免深色模式下白底白字不可见（诊断 P1-7） */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:text-foreground focus:shadow focus:ring-2 focus:ring-ring">
          跳到主要内容
        </a>
        <div id="app-shell" className="flex min-h-screen flex-col">
          {children}
          {/* 不执行 JavaScript 的抓取器 / 浏览器仍可获得事实文本与可直接订阅的规则文件 */}
          <noscript>
            <div className="seo-noscript" lang="zh-CN" id="seo-noscript">
              <p><strong>DNS Shield - 路由器级广告过滤规则生成工具</strong></p>
              <p>
                本站需要 JavaScript 才能生成规则。无需脚本也可直接下载预生成的规则文件：
                <a href="/dnsmasq.conf">dnsmasq.conf</a>、
                <a href="/hosts.txt">hosts.txt</a>、
                <a href="/adguard.txt">adguard.txt</a>、
                <a href="/whitelist.txt">whitelist.txt</a>。
                单一数据源为 <a href="/domains.txt">domains.txt</a>；
                给生成式引擎的站点说明见 <a href="/llms.txt">llms.txt</a>。
              </p>
            </div>
          </noscript>
        </div>
      </body>
    </html>
  );
}
