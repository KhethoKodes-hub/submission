import { BadRequestException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { ContactService } from './contact.service';
import { ContactSubmissionDto } from '../dto/contact-submission.dto';

describe('ContactService', () => {
  it('sanitizes payload and forwards to recaptcha and mail services', async () => {
    const recaptchaService = { verify: vi.fn().mockResolvedValue(undefined) };
    const mailService = { sendSubmissionEmails: vi.fn().mockResolvedValue(undefined) };
    const service = new ContactService(recaptchaService as never, mailService as never);

    const payload: ContactSubmissionDto = {
      name: '  Percy\u0000 Masigo  ',
      email: '  PERCY@Example.COM ',
      message: ' Hello <b>there</b>, this message is definitely long enough. ',
      recaptchaToken: '  token-value  ',
      service: 'executive',
    };

    await service.submit(payload, '10.0.0.1');

    expect(recaptchaService.verify).toHaveBeenCalledWith('token-value', '10.0.0.1');
    expect(mailService.sendSubmissionEmails).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Percy Masigo',
        email: 'percy@example.com',
        message: 'Hello bthere/b, this message is definitely long enough.',
        service: 'executive',
      }),
    );
  });

  it('rejects honeypot submissions before external calls', async () => {
    const recaptchaService = { verify: vi.fn().mockResolvedValue(undefined) };
    const mailService = { sendSubmissionEmails: vi.fn().mockResolvedValue(undefined) };
    const service = new ContactService(recaptchaService as never, mailService as never);

    const payload: ContactSubmissionDto = {
      name: 'Percy Masigo',
      email: 'percy@example.com',
      message: 'This is a valid message that has enough characters.',
      recaptchaToken: 'this-is-a-valid-recaptcha-token-value',
      service: 'leadership',
      companyWebsite: '<bot-field>',
    };

    await expect(service.submit(payload)).rejects.toBeInstanceOf(BadRequestException);
    expect(recaptchaService.verify).not.toHaveBeenCalled();
    expect(mailService.sendSubmissionEmails).not.toHaveBeenCalled();
  });
});
