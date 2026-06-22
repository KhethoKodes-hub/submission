import { expect, test } from '@playwright/test';

test('homepage renders hero and key sections', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: /Empathetic Coaching/i })).toBeVisible();
  await expect(page.locator('#about')).toBeVisible();
  await expect(page.locator('#services')).toBeVisible();
  await expect(page.locator('#contact')).toBeVisible();
});

test('desktop navigation scrolls to contact section', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop CTA is hidden on mobile layout.');

  await page.goto('/');

  await page.locator('a.nav__cta').first().click();

  await expect(page.locator('#contact')).toBeInViewport();
});
