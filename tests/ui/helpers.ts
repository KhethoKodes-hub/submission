import { Page } from '@playwright/test';

export async function mockRecaptchaAndApi(page: Page, options?: { apiStatus?: number }) {
  await page.addInitScript(() => {
    (window as Window & { grecaptcha?: unknown }).grecaptcha = {
      ready: (cb: () => void) => cb(),
      execute: () => Promise.resolve('test-recaptcha-token'),
    };
  });

  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: options?.apiStatus ?? 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, message: 'Submission received.' }),
    });
  });
}

export async function fillValidContactForm(page: Page) {
  await page.getByLabel('Full Name').fill('Percy Demo');
  await page.getByLabel('Email Address').fill('percy.demo@example.com');
  await page.getByLabel('Area of Interest').selectOption('executive');
  await page.getByLabel('Your Message').fill('I would like to schedule a coaching consultation for leadership growth.');
}
