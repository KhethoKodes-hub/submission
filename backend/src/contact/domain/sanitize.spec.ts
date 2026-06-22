import { describe, expect, it } from 'vitest';
import { sanitizePayload } from './sanitize';

describe('sanitizePayload', () => {
  it('normalizes text fields and trims recaptcha token', () => {
    const sanitized = sanitizePayload({
      name: '  Percy\u0000 Masigo  ',
      email: '  PERCY@Example.COM ',
      service: 'executive',
      message: ' Hello   there <script>  ',
      recaptchaToken: '   token-value   ',
      companyWebsite: undefined,
    });

    expect(sanitized.name).toBe('Percy Masigo');
    expect(sanitized.email).toBe('percy@example.com');
    expect(sanitized.message).toBe('Hello there script');
    expect(sanitized.recaptchaToken).toBe('token-value');
    expect(sanitized.service).toBe('executive');
  });

  it('drops an invalid service value', () => {
    const sanitized = sanitizePayload({
      name: 'Percy Masigo',
      email: 'percy@example.com',
      service: 'invalid-service' as never,
      message: 'This is a long enough valid message for validation.',
      recaptchaToken: 'some-long-enough-recaptcha-token-value',
      companyWebsite: undefined,
    });

    expect(sanitized.service).toBeUndefined();
  });

  it('sanitizes honeypot field when present', () => {
    const sanitized = sanitizePayload({
      name: 'Percy Masigo',
      email: 'percy@example.com',
      service: 'leadership',
      message: 'This is a long enough valid message for validation.',
      recaptchaToken: 'some-long-enough-recaptcha-token-value',
      companyWebsite: '  <a>bot</a>  ',
    });

    expect(sanitized.companyWebsite).toBe('abot/a');
  });
});
