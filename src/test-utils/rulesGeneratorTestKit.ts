// src/test-utils/rulesGeneratorTestKit.ts v3.23.0
// rulesGenerator 测试套件共享装置：中文翻译表与基础设置（版本取 APP_VERSION，
// IPv6 取 "::" 以覆盖最简写法）。为满足单文件 ≤200 行约束，原
// rulesGenerator.test.ts 按关注点拆为基础格式与新增格式两个测试文件，共用本装置。
// vitest.config.mts 已将 src/test-utils 排除出覆盖率统计范围。
import { getTranslation } from '../utils/i18n';
import { APP_VERSION } from '../config/version';
import type { Settings, Translation } from '../types';

export const t = getTranslation('zh-cn') as Translation;

export const baseSettings: Settings = {
  projectName: 'DNS Shield',
  version: APP_VERSION,
  ipv4: '127.0.0.1',
  ipv6: '::',
  addHeader: true,
  blockIPv6: false,
  dedupDomains: true,
  removeWildcard: true,
  adguardIncludeWhitelist: true,
  showAllFormats: true,
  visibleFormats: [],
  dnsmasqFilename: 'dnsmasq.conf',
  hostsFilename: 'hosts.txt',
  adguardFilename: 'adguard.txt',
  whitelistFilename: 'whitelist.txt',
  unboundFilename: 'unbound.conf',
  piholeFilename: 'pihole.txt',
  domainsFilename: 'domains.txt',
  bindFilename: 'rpz.db',
  smartdnsFilename: 'smartdns.conf',
  mosdnsFilename: 'mosdns_domain_set.txt',
  clashFilename: 'clash_dns.yaml',
  corednsFilename: 'coredns_hosts.txt',
};

/** 在基础设置上覆盖个别字段，避免每个用例重复展开完整 Settings。 */
export const settingsWith = (overrides: Partial<Settings>): Settings => ({ ...baseSettings, ...overrides });
