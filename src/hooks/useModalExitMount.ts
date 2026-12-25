// src/hooks/useModalExitMount.ts v3.23.28
// 弹窗退出动画延迟卸载：open 为 true 立即挂载，变 false 后保留 delay 毫秒再卸载。
// 从 GuideModal / RuleTesterModal / ScriptGeneratorModal 三处相同实现抽离。
import * as React from 'react';

export function useModalExitMount(open: boolean, delay = 200): boolean {
  const [mounted, setMounted] = React.useState(open);

  React.useEffect(() => {
    if (open) {
      // 退出动画固有模式：open 变 true 时必须立即置 mounted，
      // 但 open 变 false 后还要保留 delay 毫秒才卸载，纯派生值无法表达这段延迟期。
      // eslint-disable-next-line react-hooks/set-state-in-effect -- 退出动画延迟卸载，纯派生值无法表达
      setMounted(true);
      return;
    }
    const timer = setTimeout(() => setMounted(false), delay);
    return () => clearTimeout(timer);
  }, [open, delay]);

  // open 由 false→true 的首帧 mounted 仍为 false，但 DOM 必须立即挂载，
  // 否则 useModalA11y 的 effect 早于 closeBtnRef 就绪，初始焦点与焦点陷阱均失效。
  return mounted || open;
}
