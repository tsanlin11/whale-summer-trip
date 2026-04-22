import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility', () => {
  test('has no critical or serious WCAG 2.1 AA violations', async ({ page }) => {
    await page.goto('/');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    const criticalViolations = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );

    if (criticalViolations.length > 0) {
      const details = criticalViolations
        .map(v => `[${v.impact}] ${v.id}: ${v.description}`)
        .join('\n');
      throw new Error(`Accessibility violations found:\n${details}`);
    }
  });

  test('document has zh-TW language attribute', async ({ page }) => {
    await page.goto('/');
    const lang = await page.locator('html').getAttribute('lang');
    expect(lang).toBe('zh-TW');
  });

  test('page has exactly one h1', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveCount(1);
  });

  test('section headings use h2 under .section-title', async ({ page }) => {
    await page.goto('/');
    const count = await page.locator('.section-title h2').count();
    expect(count).toBeGreaterThan(0);
  });

  test('decorative bubbles are hidden from screen readers', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.bubble[aria-hidden="true"]')).toHaveCount(5);
  });

  test('decorative wave SVG is hidden from screen readers', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-wave[aria-hidden="true"]')).toHaveCount(1);
  });

  test('registration link has visible text label', async ({ page }) => {
    await page.goto('/');
    const link = page.locator('a[href*="forms.gle"]');
    const text = await link.textContent();
    expect(text?.trim().length).toBeGreaterThan(0);
  });

  test('charset and viewport meta tags are present', async ({ page }) => {
    await page.goto('/');
    const charset = await page.locator('meta[charset]').getAttribute('charset');
    expect(charset?.toLowerCase()).toBe('utf-8');

    const viewport = await page.locator('meta[name="viewport"]').getAttribute('content');
    expect(viewport).toContain('width=device-width');
  });
});
