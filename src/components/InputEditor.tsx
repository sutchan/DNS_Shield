// src/components/InputEditor.tsx v3.23.14
// 域名编辑器组件 —— 从 InputPanel 拆分
// DOM id 统一为 kebab-case 语义命名（source-editor / input-line-numbers），
// 与项目规范及 useHomeController.scrollToInput 的 getElementById 契约一致。
'use client';
import * as React from 'react';
import { useT } from '../context/AppContext';

interface InputEditorProps {
  sourceInput: string;
  lineNumbersRef: React.RefObject<HTMLDivElement | null>;
  sourceTextareaRef: React.RefObject<HTMLTextAreaElement | null>;
  handleSourceInput: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  syncScroll: () => void;
  /** 首屏 / 远端数据加载中：显示加载遮罩而非空编辑器（v3.23.14） */
  isLoading: boolean;
}

const InputEditor: React.FC<InputEditorProps> = ({
  sourceInput,
  lineNumbersRef,
  sourceTextareaRef,
  handleSourceInput,
  syncScroll,
  isLoading,
}) => {
  const t = useT();
  return (
    <>
      <div className="editor-container" id="editor-container" aria-busy={isLoading}>
        <div className="line-numbers" id="input-line-numbers" ref={lineNumbersRef} aria-hidden="true"></div>
        <label htmlFor="source-editor" className="sr-only">{t.inputPlaceholder}</label>
        <textarea
          id="source-editor"
          placeholder={isLoading ? String(t.toast.loading) : t.inputPlaceholder}
          value={sourceInput}
          onChange={handleSourceInput}
          onScroll={syncScroll}
          ref={sourceTextareaRef}
          aria-describedby="source-editor-help"
          aria-busy={isLoading}
          className="editor-textarea"
        />
        {isLoading && (
          <div className="editor-loading" id="editor-loading" role="status">
            <span className="editor-loading-spinner" aria-hidden="true" />
            <span>{String(t.toast.loading)}</span>
          </div>
        )}
      </div>
      <div id="source-editor-help" className="sr-only">
        {t.inputHelp}
      </div>
    </>
  );
};

export default InputEditor;
