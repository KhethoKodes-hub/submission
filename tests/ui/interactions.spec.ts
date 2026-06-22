import { expect, test } from '@playwright/test';

test('mobile menu opens and closes after selecting a section link', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'This scenario targets mobile behavior only.');

  await page.goto('/');

  const hamburger = page.locator('#hamburger');
  await expect(hamburger).toBeVisible();

  await hamburger.click();
  await expect(page.locator('#mobileMenu')).toHaveClass(/mobile-menu--open/);

  await page.locator('#mobileMenu a[href="#contact"]').click();
  await expect(page.locator('#mobileMenu')).not.toHaveClass(/mobile-menu--open/);
});

test('navigation gets scrolled style after page scroll', async ({ page }) => {
  await page.goto('/');

  await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'auto' }));
  await expect(page.locator('#nav')).toHaveClass(/nav--scrolled/);
});
