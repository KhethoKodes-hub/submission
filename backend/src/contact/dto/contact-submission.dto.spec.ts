import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { describe, expect, it } from 'vitest';
import { ContactSubmissionDto } from './contact-submission.dto';

describe('ContactSubmissionDto', () => {
  it('validates a correct payload', async () => {
    const dto = plainToInstance(ContactSubmissionDto, {
      name: 'Percy Masigo',
      email: 'percy@example.com',
      service: 'executive',
      message: 'This is a valid message with enough characters to pass validation.',
      recaptchaToken: 'a-very-long-recaptcha-token-value-used-for-tests-only',
    });

    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('fails validation for invalid fields', async () => {
    const dto = plainToInstance(ContactSubmissionDto, {
      name: 'P',
      email: 'not-an-email',
      service: 'unknown-service',
      message: 'short',
      recaptchaToken: 'tiny-token',
      companyWebsite: 'bot-site',
    });

    const errors = await validate(dto);
    const fields = errors.map((error) => error.property);

    expect(fields).toContain('name');
    expect(fields).toContain('email');
    expect(fields).toContain('service');
    expect(fields).toContain('message');
    expect(fields).toContain('recaptchaToken');
    expect(fields).toContain('companyWebsite');
  });
});
