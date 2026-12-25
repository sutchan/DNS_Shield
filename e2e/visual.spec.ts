// e2e/visual.spec.ts v3.23.25
// 视觉回归基线门禁：用计算样式断言锁定「信号控制台」视觉契约
// （令牌、Hero 深墨顶罩、输出面板钴蓝顶线、代码纸编辑器、等宽读数与明暗按钮对比），
// 相比像素截图基线不受本机字体/渲染差异影响，随 `npm run check:a11y` 一并执行。
import { test, expect, type Page } from '@playwright/test';

type Theme = 'light' | 'dark';

async function openWithTheme(page: Page, path: string, theme: Theme): Promise<void> {
  await page.addInitScript((value) => {
    try {
      window.localStorage.setItem('theme', value);
    } catch {
      /* 隐私模式下忽略，主题断言以 :root/.dark 默认值为准 */
    }
  }, theme);
  await page.goto(path, { waitUntil: 'domcontentloaded' });
  await page.locator('#main-content').waitFor({ state: 'visible' });
}

/** 读取 CSS 变量当前主题下的真实颜色（rgb 字符串），用于和计算样式比对 */
async function resolveToken(page: Page, token: string): Promise<string> {
  return page.evaluate((name) => {
    const probe = document.createElement('span');
    probe.style.color = `hsl(var(--${name}))`;
    document.body.appendChild(probe);
    const value = getComputedStyle(probe).color;
    probe.remove();
    return value;
  }, token);
}

async function cssVar(page: Page, name: string): Promise<string> {
  return page.evaluate(
    (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim(),
    name
  );
}

test.describe('视觉回归 · 首页浅色主题', () => {
  test.beforeEach(async ({ page }) => {
    await openWithTheme(page, '/', 'light');
  });

  test('设计令牌与圆角体系符合基线', async ({ page }) => {
    expect(await page.locator('html').evaluate((el) => el.classList.contains('dark'))).toBe(false);
    expect(await cssVar(page, '--background')).toBe('216 33% 97%');
    expect(await cssVar(page, '--primary')).toBe('217 89% 47%');
    // 浏览器序列化自定义属性会去掉前导 0（0.5rem → .5rem），用正则兼容
    expect(await cssVar(page, '--radius-xl')).toMatch(/^0?\.5rem$/);
    expect(await cssVar(page, '--code-bg')).toBe('216 32% 96.5%');
    expect(await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      await resolveToken(page, 'background')
    );
  });

  test('Hero 为深墨顶罩、浅色主 CTA 与按标点断行标题', async ({ page }) => {
    const hero = await page.locator('#hero').evaluate((el) => {
      const s = getComputedStyle(el);
      return { bg: s.backgroundImage, radius: s.borderRadius, color: s.color };
    });
    expect(hero.bg).toContain('linear-gradient');
    expect(hero.radius).toBe('12px');
    expect(hero.color).toBe(await resolveToken(page, 'hero-fg'));

    const title = await page.locator('#hero-title').evaluate((el) => {
      const s = getComputedStyle(el);
      return { wordBreak: s.wordBreak, color: s.color };
    });
    expect(title.wordBreak).toBe('keep-all');
    expect(title.color).toBe(await resolveToken(page, 'hero-fg'));

    expect(await page.locator('#cta-start').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      await resolveToken(page, 'hero-fg')
    );
    const hrefs = await page.locator('#usage-steps a').evaluateAll((els) =>
      els.map((el) => el.getAttribute('href'))
    );
    expect(hrefs).toEqual(['#source-editor', '#output-format-select-btn', '#download-btn']);
  });

  test('输出面板钴蓝顶线、代码纸表面与等宽读数', async ({ page }) => {
    expect(await page.locator('#output-panel').evaluate((el) => el.classList.contains('output-panel'))).toBe(
      true
    );
    const rule = await page.locator('#output-panel').evaluate((el) => {
      const s = getComputedStyle(el, '::before');
      return { bg: s.backgroundColor, height: s.height };
    });
    expect(rule.bg).toBe(await resolveToken(page, 'primary'));
    expect(rule.height).toBe('3px');

    expect(await page.locator('#editor-container').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      await resolveToken(page, 'code-bg')
    );
    expect(await page.locator('#output-preview-area').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      await resolveToken(page, 'code-bg')
    );

    const grid = await page.locator('#preview-stats').evaluate((el) => {
      const s = getComputedStyle(el);
      return { display: s.display, cols: s.gridTemplateColumns.split(' ').length };
    });
    expect(grid).toEqual({ display: 'grid', cols: 4 });
    expect(await page.locator('#blacklistCount').evaluate((el) => getComputedStyle(el).fontFamily)).toContain(
      'mono'
    );

    // 主操作固定最右：输入区生成规则 / 输出区下载
    expect(await page.locator('#input-editor-actions button').last().getAttribute('id')).toBe('parse-btn');
    expect(await page.locator('#output-actions button').last().getAttribute('id')).toBe('download-btn');

    // 页脚版本号：等宽、完整对比度（不叠透明度）且格式固定
    const version = await page.locator('#version-display').evaluate((el) => {
      const s = getComputedStyle(el);
      return { opacity: s.opacity, color: s.color, family: s.fontFamily };
    });
    expect(version.opacity).toBe('1');
    expect(version.color).toBe(await resolveToken(page, 'muted-foreground'));
    expect(version.family).toContain('mono');
    expect((await page.locator('#version-display').textContent()) ?? '').toMatch(
      /^V\d+\.\d+\.\d+· build \d{10}$/
    );
  });

  test('窄屏输出工具栏：格式下拉与图标按钮保持同排', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openWithTheme(page, '/', 'light');
    const formatBox = await page.locator('#output-format-select-btn').boundingBox();
    const actionsBox = await page.locator('#output-tool-actions').boundingBox();
    expect(formatBox).not.toBeNull();
    expect(actionsBox).not.toBeNull();
    if (!formatBox || !actionsBox) return;
    const formatCenterY = formatBox.y + formatBox.height / 2;
    const actionsCenterY = actionsBox.y + actionsBox.height / 2;
    expect(Math.abs(formatCenterY - actionsCenterY)).toBeLessThan(4);
    expect(formatBox.x + formatBox.width).toBeLessThanOrEqual(actionsBox.x + 1);
    expect(actionsBox.x + actionsBox.width).toBeLessThanOrEqual(390);
  });
});

test.describe('视觉回归 · 首页深色主题', () => {
  test('深色令牌与主按钮深墨文字', async ({ page }) => {
    await openWithTheme(page, '/', 'dark');
    expect(await page.locator('html').evaluate((el) => el.classList.contains('dark'))).toBe(true);
    expect(await cssVar(page, '--primary')).toBe('217 92% 65%');
    expect(await cssVar(page, '--primary-foreground')).toBe('222 47% 8%');
    expect(await cssVar(page, '--card')).toBe('220 33% 9%');

    const parseBtn = await page.locator('#parse-btn').evaluate((el) => {
      const s = getComputedStyle(el);
      return { bg: s.backgroundColor, color: s.color, radius: s.borderRadius };
    });
    expect(parseBtn.bg).toBe(await resolveToken(page, 'primary'));
    expect(parseBtn.color).toBe(await resolveToken(page, 'primary-foreground'));
    expect(parseBtn.radius).toBe('8px');

    expect(
      await page.locator('#output-panel').evaluate((el) => getComputedStyle(el, '::before').backgroundColor)
    ).toBe(await resolveToken(page, 'primary'));
    expect(await page.locator('#editor-container').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      await resolveToken(page, 'code-bg')
    );
  });
});

test.describe('视觉回归 · 关于页', () => {
  test('事实页沿用药纸表面与标题排版令牌', async ({ page }) => {
    await openWithTheme(page, '/about', 'light');
    expect(await page.locator('body').evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(
      await resolveToken(page, 'background')
    );
    const h1 = await page.locator('#about-page-heading').evaluate((el) => {
      const s = getComputedStyle(el);
      return { weight: s.fontWeight, color: s.color };
    });
    expect(h1.weight).toBe('700');
    expect(h1.color).toBe(await resolveToken(page, 'foreground'));

    const faq = await page.locator('.seo-faq-item').first().evaluate((el) => {
      const s = getComputedStyle(el);
      return { radius: s.borderRadius, bg: s.backgroundColor };
    });
    expect(faq.radius).toBe('8px');
    expect(faq.bg).toBe(await resolveToken(page, 'card'));
  });
});
