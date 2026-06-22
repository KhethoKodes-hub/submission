import { BadRequestException, Injectable } from '@nestjs/common';
import axios from 'axios';
import { appConfig } from '../../common/config/app.config';

interface RecaptchaResponse {
  success: boolean;
  score: number;
  action: string;
}

@Injectable()
export class RecaptchaService {
  async verify(token: string, remoteIp?: string): Promise<void> {
    const form = new URLSearchParams();
    form.set('secret', appConfig.recaptchaSecretKey);
    form.set('response', token);
    if (remoteIp) {
      form.set('remoteip', remoteIp);
    }

    const { data } = await axios.post<RecaptchaResponse>(
      'https://www.google.com/recaptcha/api/siteverify',
      form.toString(),
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        timeout: 5000,
      },
    );

    if (!data.success) {
      throw new BadRequestException('Verification failed. Please try again.');
    }
    if (data.action !== appConfig.recaptchaExpectedAction) {
      throw new BadRequestException('Invalid verification action.');
    }
    if (data.score < appConfig.recaptchaMinScore) {
      throw new BadRequestException('Submission blocked. Please retry.');
    }
  }
}
