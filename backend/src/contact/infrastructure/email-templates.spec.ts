import { describe, expect, it } from 'vitest';
import { buildAcknowledgementEmail, buildNotificationEmail } from './email-templates';

describe('email templates', () => {
  const payload = {
    name: 'Percy <Masigo>',
    email: 'percy@example.com',
    service: 'executive' as const,
    message: 'Hello <script>alert(1)</script> this is long enough for tests.',
    recaptchaToken: 'long-enough-token-value-for-tests-only',
  };

  it('builds acknowledgement email with escaped html content', async () => {
    const email = await buildAcknowledgementEmail(payload);

    expect(email.subject).toBe('We received your message | Coaching with Percy');
    expect(email.text).toContain('Area: executive');
    expect(email.text).toContain('Message: Hello <script>alert(1)</script> this is long enough for tests.');
    expect(email.html).toContain('Percy &lt;Masigo&gt;');
    expect(email.html).toContain('Hello &lt;script&gt;alert(1)&lt;/script&gt; this is long enough for tests.');
  });

  it('builds notification email with escaped html and expected text', async () => {
    const email = await buildNotificationEmail(payload);

    expect(email.subject).toBe('New contact form submission from Percy <Masigo>');
    expect(email.text).toContain('Email: percy@example.com');
    expect(email.text).toContain('Message:');
    expect(email.html).toContain('percy@example.com');
    expect(email.html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
  });
});
