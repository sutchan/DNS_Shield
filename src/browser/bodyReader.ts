// src/browser/bodyReader.ts v3.23.31
// 流式响应体读取与体积护栏（从 fileUtils.ts 拆出以控制主文件行数）。
// 单次响应体积上限 10MB，超限立即中止并释放底层流，防止恶意/异常大响应耗尽内存（DoS 防护）。
import { parseContentLength, exceedsSizeLimit } from '../utils/fetchGuards';

/** 单次响应体积上限（10MB） */
export const MAX_RESPONSE_SIZE = 10 * 1024 * 1024;

export const readBodyWithSizeLimit = async (response: Response, maxSize: number): Promise<string> => {
  const reader = response.body?.getReader();
  if (!reader) {
    // 无流式读取能力时（少数环境），回退一次性读取前先按 content-length 硬拒，
    // 避免绕过 10MB 体积上限（DoS 护栏）一次性载入超大响应。
    // v3.23.26：content-length 校验与流式路径共用 fetchGuards 纯函数；
    // 头缺失/伪造时再按实际 UTF-8 字节数校验，与 domainFetch 的无流分支口径一致。
    const declaredLength = parseContentLength(response.headers.get('content-length'));
    if (exceedsSizeLimit(declaredLength, 0, maxSize)) {
      throw new Error(`响应体积超过上限（${Math.round(maxSize / 1024 / 1024)}MB）`);
    }
    const plainText = await response.text();
    if (exceedsSizeLimit(null, new TextEncoder().encode(plainText).length, maxSize)) {
      throw new Error(`响应体积超过上限（${Math.round(maxSize / 1024 / 1024)}MB）`);
    }
    return plainText;
  }
  let received = 0;
  let result = '';
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      received += value.byteLength;
      if (received > maxSize) {
        throw new Error(`响应体积超过上限（${Math.round(maxSize / 1024 / 1024)}MB）`);
      }
      result += decoder.decode(value, { stream: true });
    }
    // 仅在正常结束时解码尾部，避免超体积抛错后 finally 中 decode 抛异常
    // 掩盖原始"响应过大"错误信息
    result += decoder.decode();
  } catch (err) {
    if (received > maxSize) {
      // 超限时主动关闭底层流，避免下载在后台继续占用带宽与内存
      void reader.cancel().catch(() => {});
      throw new Error(`响应体积超过上限（${Math.round(maxSize / 1024 / 1024)}MB）`);
    }
    throw err;
  }
  return result;
};
