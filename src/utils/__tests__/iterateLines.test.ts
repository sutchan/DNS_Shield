// src/utils/__tests__/iterateLines.test.ts v3.23.6
// 逐行迭代契约回归（T-PERF-01）：与 split('\n') 行为逐例比对。
import { describe, it, expect } from 'vitest';
import { forEachLine, countIterableLines } from '../iterateLines';
import { buildLineOffsets, sliceLines } from '../lineSlice';

const collect = (text: string): string[] => {
  const out: string[] = [];
  forEachLine(text, (line) => out.push(line));
  return out;
};

describe('forEachLine', () => {
  it('与 split("\\n") 逐例一致（含空串、尾随换行、连续换行）', () => {
    const samples = ['', 'a', 'a\nb', 'a\n', '\n', '\n\n', 'a\nb\n', 'a\r\nb', '# c\nx\n\n'];
    for (const s of samples) {
      expect(collect(s)).toEqual(s === '' ? [] : s.split('\n'));
    }
  });
  it('回调收到正确 index', () => {
    const idx: number[] = [];
    forEachLine('a\nb\nc', (_, i) => idx.push(i));
    expect(idx).toEqual([0, 1, 2]);
  });
  it('10 万行迭代不栈溢出且行数正确', () => {
    const text = Array.from({ length: 100000 }, (_, i) => `d${i}.example.com`).join('\n');
    let n = 0;
    forEachLine(text, () => { n++; });
    expect(n).toBe(100000);
  });
});

describe('countIterableLines', () => {
  it('与 split("\\n").length 同契约', () => {
    expect(countIterableLines('')).toBe(0);
    expect(countIterableLines('a')).toBe(1);
    expect(countIterableLines('a\nb')).toBe(2);
    expect(countIterableLines('a\n')).toBe(2);
    expect(countIterableLines('\n')).toBe(2);
  });
});

// v3.23.26：虚拟列表按需切片（lineSlice）与 split('\n') 全量结果逐例一致
describe('lineSlice', () => {
  it('偏移计数与切片结果和 split("\\n") 一致', () => {
    const samples = ['', 'a', 'a\nb', 'a\n', '\n', '\n\n', 'a\nb\n', 'a\r\nb\n\nc'];
    for (const s of samples) {
      const expected = s === '' ? [] : s.split('\n');
      const offsets = buildLineOffsets(s);
      expect(offsets.length).toBe(expected.length);
      expect(sliceLines(s, offsets, 0, offsets.length)).toEqual(expected);
    }
  });

  it('仅返回可视区间且越界自动夹取', () => {
    const text = 'l0\nl1\nl2\nl3\nl4';
    const offsets = buildLineOffsets(text);
    expect(sliceLines(text, offsets, 1, 3)).toEqual(['l1', 'l2']);
    expect(sliceLines(text, offsets, -5, 2)).toEqual(['l0', 'l1']);
    expect(sliceLines(text, offsets, 4, 99)).toEqual(['l4']);
    expect(sliceLines(text, offsets, 9, 12)).toEqual([]);
    expect(sliceLines(text, offsets, 3, 1)).toEqual([]);
  });

  it('10 万行文本按区间切片不分配全量数组', () => {
    const text = Array.from({ length: 100000 }, (_, i) => `line-${i}`).join('\n');
    const offsets = buildLineOffsets(text);
    expect(offsets.length).toBe(100000);
    expect(sliceLines(text, offsets, 50000, 50002)).toEqual(['line-50000', 'line-50001']);
    expect(sliceLines(text, offsets, 99999, 100000)).toEqual(['line-99999']);
  });
});
