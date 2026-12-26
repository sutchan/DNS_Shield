/** @type {import('next').NextConfig} */

// 版本号权威源为 package.json（T-VER-01）：构建期读取，禁止在配置里再写一份字面量，
// 否则 npm version 后需手工同步多处，sync-facts --check 又覆盖不到本文件。
const { version: appVersion } = require('./package.json');

// 统一安全响应头：生产环境的唯一来源（原 vercel.json 双写已移除，不再需要跨文件同步）。
// 历史上两处各写一份且不一致——此处曾缺 HSTS/COOP/CORP/X-Frame-Options，
// 且 frame-ancestors 为 *；现由本文件的 headers() 单点维护。
// dev 差异：next dev 的 webpack 以 eval 执行模块，浏览器 / 内嵌 WebView 预览时
// 会被 CSP 拦截（Refused to evaluate a string as JavaScript），故仅开发模式放行
// 'unsafe-eval'；内嵌 WebView / 浏览器插件还会通过 <object data="data:image/svg+xml;base64,...">
// 注入探测资源，被 object-src 'none' 拦截产生噪音（应用自身不使用 <object>/<embed>），
// 故仅开发模式改用 data:（CSP 规范不允许 'none' 与其他源并列，否则整条指令被忽略）。
// 生产构建（next build / next start）仍为严格的 object-src 'none'。
const isDev = process.env.NODE_ENV !== 'production';

// T-AUD-M02：connect-src 不再使用宽泛的 https: 通配；只枚举应用真实会请求的 host。
// 默认预设与 src/config/fetchHosts.ts 保持一致；环境变量自定义预设时同步加入。
const defaultFetchHosts = [
  'raw.githubusercontent.com',
  'cdn.jsdelivr.net',
  'easylist-downloads.adblockplus.org',
];
const envFetchHosts = [
  process.env.NEXT_PUBLIC_DOMAINS_URL,
  process.env.NEXT_PUBLIC_PRESET_BUILTIN,
  process.env.NEXT_PUBLIC_PRESET_ADGUARD,
  process.env.NEXT_PUBLIC_PRESET_EASYLIST,
  process.env.NEXT_PUBLIC_PRESET_NEOHOSTS,
].map((value) => {
  if (!value) return null;
  try { return new URL(value).host.toLowerCase(); } catch { return null; }
}).filter(Boolean);
const connectSrc = [
  "'self'",
  ...[...new Set([...defaultFetchHosts, ...envFetchHosts])].map((host) => `https://${host}`),
  'https://www.google-analytics.com',
  // v3.23.13：gtag 在 sendBeacon/图片回退外会走 fetch 到 www.google.com/g/collect，缺此源会被 CSP 拦截
  'https://www.google.com',
].join(' ');

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com https://www.google-analytics.com`,
      "img-src 'self' data: https: blob: https://www.google-analytics.com",
      // v3.23.33：字体改为系统字体栈（不再请求 Google Fonts），移除失效的字体 host
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self'",
      `connect-src ${connectSrc}`,
      "frame-src 'none'",
      "frame-ancestors 'none'",
      isDev ? "object-src data:" : "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "worker-src 'self' blob:",
      "upgrade-insecure-requests"
    ].join('; ')
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY'
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin'
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'Cross-Origin-Opener-Policy',
    value: 'same-origin'
  },
  {
    key: 'Cross-Origin-Resource-Policy',
    value: 'same-origin'
  }
];

// 构建编号：本地构建时间到分钟（yymmddhhmm，2 位年），由构建流程在启动时生成并注入客户端。
// 经 NEXT_PUBLIC_ 前缀暴露给浏览器端；CI 可覆盖该值以反映真实构建时间。
// 注入缺失时页脚回退为版本号（见 src/components/Footer.tsx）。
const buildTimeId = () => {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${String(d.getFullYear()).slice(-2)}${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}`;
};

const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  env: {
    version: appVersion,
    NEXT_PUBLIC_BUILD_ID: process.env.NEXT_PUBLIC_BUILD_ID || buildTimeId()
  },
  devIndicators: {
    buildActivity: false
  },
  onDemandEntries: {
    maxInactiveAge: 25 * 1000,
    pagesBufferLength: 2
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders
      }
    ];
  }
}

module.exports = nextConfig
