import { BadRequestException, Injectable } from '@nestjs/common';
import { ContactSubmissionDto } from '../dto/contact-submission.dto';
import { MailService } from '../infrastructure/mail.service';
import { RecaptchaService } from '../infrastructure/recaptcha.service';
import { sanitizePayload } from '../domain/sanitize';

@Injectable()
export class ContactService {
  constructor(
    private readonly recaptchaService: RecaptchaService,
    private readonly mailService: MailService,
  ) {}

  async submit(payload: ContactSubmissionDto, remoteIp?: string): Promise<void> {
    const sanitized = sanitizePayload(payload);

    if (sanitized.companyWebsite) {
      throw new BadRequestException('Invalid submission.');
    }

    await this.recaptchaService.verify(sanitized.recaptchaToken, remoteIp);
    await this.mailService.sendSubmissionEmails(sanitized);
  }
}
