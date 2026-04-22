import { test, expect } from '@playwright/test';

// Disable CSS animations before each test so screenshots are deterministic.
const freezeAnimations = async page =>
  page.addStyleTag({
    content: '*, *::before, *::after { animation-duration: 0s !important; transition-duration: 0s !important; }',
  });

test.describe('Visual regression', () => {
  test('hero section', async ({ page }) => {
    await page.goto('/');
    await freezeAnimations(page);
    await expect(page.locator('.hero')).toHaveScreenshot('hero.png');
  });

  test('timeline section', async ({ page }) => {
    await page.goto('/');
    await freezeAnimations(page);
    await expect(page.locator('.timeline')).toHaveScreenshot('timeline.png');
  });

  test('subsidy breakdown blocks', async ({ page }) => {
    await page.goto('/');
    await freezeAnimations(page);
    await expect(page.locator('.volunteer-block')).toHaveScreenshot('volunteer-block.png');
    await expect(page.locator('.family-block')).toHaveScreenshot('family-block.png');
  });

  test('full page', async ({ page }) => {
    await page.goto('/');
    await freezeAnimations(page);
    await expect(page).toHaveScreenshot('full-page.png', { fullPage: true });
  });
});
