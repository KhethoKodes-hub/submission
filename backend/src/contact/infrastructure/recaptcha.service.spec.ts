import { BadRequestException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import axios from 'axios';
import { RecaptchaService } from './recaptcha.service';

vi.mock('axios', () => {
  return {
    default: {
      post: vi.fn(),
    },
  };
});

describe('RecaptchaService', () => {
  const mockedAxios = vi.mocked(axios, true);

  beforeEach(() => {
    mockedAxios.post.mockReset();
  });

  it('accepts a valid recaptcha response', async () => {
    mockedAxios.post.mockResolvedValueOnce({
      data: {
        success: true,
        action: 'contact_submit',
        score: 0.9,
      },
    });

    const service = new RecaptchaService();

    await expect(service.verify('token-value', '127.0.0.1')).resolves.toBeUndefined();

    expect(mockedAxios.post).toHaveBeenCalledWith(
      'https://www.google.com/recaptcha/api/siteverify',
      expect.stringContaining('response=token-value'),
      expect.objectContaining({ timeout: 5000 }),
    );
    expect(mockedAxios.post.mock.calls[0][1]).toContain('remoteip=127.0.0.1');
  });

  it('rejects failed recaptcha verification', async () => {
    mockedAxios.post.mockResolvedValueOnce({
      data: {
        success: false,
        action: 'contact_submit',
        score: 0.9,
      },
    });

    const service = new RecaptchaService();

    await expect(service.verify('token-value')).rejects.toBeInstanceOf(BadRequestException);
  });

  it('rejects action mismatch and low score responses', async () => {
    mockedAxios.post.mockResolvedValueOnce({
      data: {
        success: true,
        action: 'other_action',
        score: 0.9,
      },
    });

    const service = new RecaptchaService();
    await expect(service.verify('token-value')).rejects.toBeInstanceOf(BadRequestException);

    mockedAxios.post.mockResolvedValueOnce({
      data: {
        success: true,
        action: 'contact_submit',
        score: 0.1,
      },
    });

    await expect(service.verify('token-value')).rejects.toBeInstanceOf(BadRequestException);
  });
});
