import { test, expect } from '@playwright/test';

test.describe('Page load and content', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('has correct page title', async ({ page }) => {
    await expect(page).toHaveTitle('鯨夏藝起看海去・新興志工墾丁行');
  });

  test('displays hero heading', async ({ page }) => {
    const h1 = page.locator('h1.hero-title');
    await expect(h1).toBeVisible();
    await expect(h1).toContainText('鯨夏藝起看海去');
    await expect(h1).toContainText('新興志工墾丁行');
  });

  test('shows event date', async ({ page }) => {
    const dateBadge = page.locator('.hero-date');
    await expect(dateBadge).toBeVisible();
    await expect(dateBadge).toContainText('2026 年 6 月 26 日');
  });

  test('has 8 timeline items', async ({ page }) => {
    const items = page.locator('.tl-item');
    await expect(items).toHaveCount(8);
  });

  test('timeline starts at 08:30 from Kaohsiung', async ({ page }) => {
    const firstItem = page.locator('.tl-item').first();
    await expect(firstItem.locator('.tl-time')).toHaveText('08:30');
    await expect(firstItem.locator('.tl-name')).toHaveText('高雄出發');
  });

  test('timeline ends with return trip at 15:30', async ({ page }) => {
    const lastItem = page.locator('.tl-item').last();
    await expect(lastItem.locator('.tl-name')).toHaveText('返回高雄');
    await expect(lastItem.locator('.tl-time')).toHaveText('15:30');
  });

  test('shows base trip cost as $950', async ({ page }) => {
    const costCard = page.locator('.info-card.gold-top');
    await expect(costCard).toContainText('$950');
  });

  test('shows required documents', async ({ page }) => {
    const docCard = page.locator('.info-card').nth(1);
    await expect(docCard).toContainText('身分證');
    await expect(docCard).toContainText('健保卡');
  });

  test('shows volunteer subsidized price of $500', async ({ page }) => {
    const volunteerBlock = page.locator('.volunteer-block');
    await expect(volunteerBlock.locator('.subsidy-price-tag')).toContainText('$500');
  });

  test('shows family full price of $950', async ({ page }) => {
    const familyBlock = page.locator('.family-block');
    await expect(familyBlock.locator('.subsidy-price-tag')).toContainText('$950');
  });

  test('subsidy breakdown deducts $100 + $350 from volunteer price', async ({ page }) => {
    const volunteerBody = page.locator('.volunteer-block .subsidy-breakdown');
    await expect(volunteerBody).toContainText('－$100');
    await expect(volunteerBody).toContainText('－$350');
    await expect(volunteerBody.locator('.sb-val.final')).toContainText('$500');
  });

  test('has 4 sponsors listed', async ({ page }) => {
    const sponsors = page.locator('.sponsor-item');
    await expect(sponsors).toHaveCount(4);
  });

  test('has 5 tip chips', async ({ page }) => {
    const tips = page.locator('.tip-chip');
    await expect(tips).toHaveCount(5);
  });

  test('registration link points to correct Google Forms URL', async ({ page }) => {
    const link = page.locator('a[href*="forms.gle"]');
    await expect(link).toHaveAttribute('href', 'https://forms.gle/g8cx5pfafoPRcaA89');
  });

  test('registration link opens in new tab with safe rel attribute', async ({ page }) => {
    const link = page.locator('a[href*="forms.gle"]');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('all 5 section headings are present', async ({ page }) => {
    const headings = page.locator('.section-title h2');
    await expect(headings).toHaveCount(5);
  });

  test('footer contains organizer name and date', async ({ page }) => {
    const footer = page.locator('footer');
    await expect(footer).toContainText('新興分局');
    await expect(footer).toContainText('2026.06.26');
  });
});
