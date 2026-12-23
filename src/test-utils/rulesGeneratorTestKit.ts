// src/test-utils/rulesGeneratorTestKit.ts v3.23.2
// rulesGenerator 测试套件共享装置：复用 rulesTestKit 的基础设置，
// 仅覆盖版本（取 APP_VERSION）与 IPv6（取 "::" 以覆盖最简写法）。
// vitest.config.mts 已将 src/test-utils 排除出覆盖率统计范围。
import { APP_VERSION } from '../config/version';
import { baseSettings as sharedBaseSettings, t } from './rulesTestKit';
import type { Settings } from '../types';

export { t };

export const baseSettings: Settings = {
  ...sharedBaseSettings,
  version: APP_VERSION,
  ipv6: '::',
};

/** 在基础设置上覆盖个别字段，避免每个用例重复展开完整 Settings。 */
export const settingsWith = (overrides: Partial<Settings>): Settings => ({ ...baseSettings, ...overrides });
