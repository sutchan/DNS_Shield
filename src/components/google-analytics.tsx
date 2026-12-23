'use client';

// Google Analytics 4（GA4）接线：衡量 ID 取自构建期环境变量 NEXT_PUBLIC_GA_MEASUREMENT_ID。
// 未配置 / 格式不合法 / 非生产环境时不渲染任何脚本，避免污染统计与本地噪声。
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const GA_ID_PATTERN = /^G-[A-Z0-9-]+$/;

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || !GA_ID_PATTERN.test(GA_MEASUREMENT_ID)) return;
    if (!pathname) return;
    if (lastPath.current === null) {
      lastPath.current = pathname;
      return;
    }
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'page_view', {
      page_path: pathname,
    });
  }, [pathname]);

  if (process.env.NODE_ENV !== 'production') return null;
  if (!GA_MEASUREMENT_ID || !GA_ID_PATTERN.test(GA_MEASUREMENT_ID)) return null;

  return (
    <>
      <Script
        id="ga4-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
