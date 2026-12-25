// src/utils/lineSlice.ts v3.23.26
// 大文本按行切片（虚拟列表专用）：只记录每行起始偏移（Int32Array），
// 按可视区间按需 slice 出少量行字符串，替代 content.split('\n') 的整块
// 行数组分配（12 万行输出下可省去十余万个临时字符串）。
// 契约与 String.prototype.split('\n') 完全一致：'' → 0 行；"a\n" → ['a', '']。

/** 计算每行起始偏移（与 split('\n') 行数一致；空串返回空数组） */
export const buildLineOffsets = (text: string): Int32Array => {
  if (text === '') return new Int32Array(0);
  let count = 1;
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 10) count++;
  }
  const offsets = new Int32Array(count);
  let next = 1;
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 10) offsets[next++] = i + 1;
  }
  return offsets;
};

/** 取出 [start, end) 区间内的行文本（越界自动夹取，不抛错） */
export const sliceLines = (
  text: string,
  offsets: Int32Array,
  start: number,
  end: number
): string[] => {
  const total = offsets.length;
  const from = Math.max(0, Math.min(start, total));
  const to = Math.max(from, Math.min(end, total));
  const lines = new Array<string>(to - from);
  for (let i = from; i < to; i++) {
    const lineStart = offsets[i];
    const lineEnd = i + 1 < total ? offsets[i + 1] - 1 : text.length;
    lines[i - from] = text.slice(lineStart, lineEnd);
  }
  return lines;
};
