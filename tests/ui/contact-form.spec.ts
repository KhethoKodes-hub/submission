import { expect, test } from '@playwright/test';
import { fillValidContactForm, mockRecaptchaAndApi } from './helpers';

test('shows validation message for invalid fields', async ({ page }) => {
  await page.goto('/');

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: /Send Message/i }).click();

  await expect(page.locator('#formStatus')).toHaveText(/Please correct the highlighted fields/i);
  await expect(page.locator('.form-group--error')).toHaveCount(3);
});

test('submits contact form and shows success panel', async ({ page }) => {
  await mockRecaptchaAndApi(page);
  await page.goto('/');

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await fillValidContactForm(page);

  const submitButton = page.getByRole('button', { name: /Send Message/i });
  await submitButton.click();

  await expect(page.locator('#contactForm')).toBeHidden();
  await expect(page.locator('#formSuccess')).toBeVisible();
  await expect(page.locator('#formSuccess h3')).toHaveText('Message Received');
});
