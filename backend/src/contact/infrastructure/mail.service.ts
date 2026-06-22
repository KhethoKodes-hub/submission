import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import nodemailer, { Transporter } from 'nodemailer';
import { appConfig } from '../../common/config/app.config';
import { ContactSubmissionDto } from '../dto/contact-submission.dto';
import { buildAcknowledgementEmail, buildNotificationEmail } from './email-templates';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: appConfig.smtpHost,
      port: appConfig.smtpPort,
      secure: appConfig.smtpSecure,
      auth: {
        user: appConfig.smtpUser,
        pass: appConfig.smtpPass,
      },
    });
  }

  private getFromAddress(): string {
    const configuredFrom = appConfig.mailFrom.trim();

    if (configuredFrom.includes('<') || configuredFrom.includes('@')) {
      return configuredFrom;
    }

    return `${configuredFrom} <${appConfig.smtpUser}>`;
  }

  private formatErrorReason(reason: unknown): string {
    if (reason instanceof Error) {
      return reason.message;
    }

    if (typeof reason === 'object' && reason !== null) {
      return JSON.stringify(reason);
    }

    return String(reason);
  }

  async sendSubmissionEmails(payload: ContactSubmissionDto): Promise<void> {
    const acknowledgementEmail = await buildAcknowledgementEmail(payload);
    const notificationEmail = await buildNotificationEmail(payload);
    const fromAddress = this.getFromAddress();

    const acknowledgement = this.transporter.sendMail({
      from: fromAddress,
      to: payload.email,
      replyTo: appConfig.mailReplyTo,
      subject: acknowledgementEmail.subject,
      text: acknowledgementEmail.text,
      html: acknowledgementEmail.html,
    });

    const notification = this.transporter.sendMail({
      from: fromAddress,
      to: appConfig.contactNotificationEmail,
      replyTo: payload.email,
      subject: notificationEmail.subject,
      text: notificationEmail.text,
      html: notificationEmail.html,
    });

    const settled = await Promise.allSettled([acknowledgement, notification]);
    const rejected = settled.filter((result): result is PromiseRejectedResult => result.status === 'rejected');

    if (rejected.length > 0) {
      rejected.forEach((result, index) => {
        this.logger.error(
          `SMTP send failed for message #${index + 1}: ${this.formatErrorReason(result.reason)}`,
        );
      });

      throw new InternalServerErrorException('Unable to deliver email at this time.');
    }
  }
}
