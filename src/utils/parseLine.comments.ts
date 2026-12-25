// src/utils/parseLine.comments.ts v3.23.28
// 单行解析的注释与扩展过滤语法判定（从 parseLine.ts 按职责拆分）。

/** AdGuard / EasyList 元素隐藏与扩展过滤语法（## / #@# / #?# / #$# / #%# 等）
 *  不支持解析，必须整行跳过；若按首个 '#' 截断会把 example.com##.banner
 *  误判为合法黑名单域名 example.com，造成整域误拦截。 */
export const isUnsupportedExtendedRule = (trimmed: string): boolean =>
  /#(?:#|@#|\?#|\$#|%#)/.test(trimmed);

/** 仅将空白前的 '#' 视为行内注释，避免把规则本体中含 '#' 的内容截断后误当域名 */
export const findInlineCommentIndex = (trimmed: string): number =>
  trimmed.search(/\s#/);
