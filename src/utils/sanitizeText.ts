// src/utils/sanitizeText.ts v3.23.33
// 用户设置项等可控文本的单行净化：去除 CR/LF 与控制字符，
// 防止 projectName / version 注入头部注释或 ipv4 / ipv6 拆出额外规则行（T-SEC 审查项）。

/** 去除 CR/LF 与控制字符（头部注释字段用，允许保留普通空格） */
export const stripControlChars = (value: string): string =>
  value.replace(/[\r\n\u0000-\u001f\u007f]+/g, '');

/** 净化规则中的单 token 字段（IP 等）：去控制字符并压缩空白，避免多列注入 */
export const sanitizeRuleToken = (value: string): string =>
  stripControlChars(value).replace(/\s+/g, '');
