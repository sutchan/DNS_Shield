// src/components/ui/Toast.tsx v3.23.33
// 全局 Toaster 挂载组件；调用方统一直接从 'sonner' 导入 toast（不再重复转出）。
'use client';

import { Toaster } from 'sonner';

interface ToastProviderProps {
  children?: React.ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps = {}) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'hsl(var(--background))',
            color: 'hsl(var(--foreground))',
            border: '1px solid hsl(var(--border))',
          },
          className: 'toast-sonner',
        }}
        closeButton
        richColors
        theme="system"
      />
    </>
  );
}
