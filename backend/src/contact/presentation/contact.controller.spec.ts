import { describe, expect, it, vi } from 'vitest';
import { ContactController } from './contact.controller';
import { ContactSubmissionDto } from '../dto/contact-submission.dto';

describe('ContactController', () => {
  it('delegates submit to ContactService and returns success payload', async () => {
    const submit = vi.fn().mockResolvedValue(undefined);
    const controller = new ContactController({ submit } as never);

    const payload: ContactSubmissionDto = {
      name: 'Percy Masigo',
      email: 'percy@example.com',
      message: 'This is a valid message that has enough characters.',
      recaptchaToken: 'this-is-a-valid-recaptcha-token-value',
      service: 'executive',
    };

    const result = await controller.submit(payload, '127.0.0.1');

    expect(submit).toHaveBeenCalledWith(payload, '127.0.0.1');
    expect(result).toEqual({ success: true, message: 'Submission received.' });
  });
});
