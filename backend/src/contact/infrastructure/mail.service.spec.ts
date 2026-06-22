import { InternalServerErrorException } from '@nestjs/common';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const sendMailMock = vi.hoisted(() => vi.fn());
const createTransportMock = vi.hoisted(() => vi.fn(() => ({ sendMail: sendMailMock })));
const buildAcknowledgementEmailMock = vi.hoisted(() =>
  vi.fn().mockResolvedValue({
    subject: 'Acknowledgement',
    text: 'Ack text',
    html: '<p>Ack</p>',
  }),
);
const buildNotificationEmailMock = vi.hoisted(() =>
  vi.fn().mockResolvedValue({
    subject: 'Notification',
    text: 'Notification text',
    html: '<p>Notification</p>',
  }),
);

vi.mock('nodemailer', () => ({
  default: {
    createTransport: createTransportMock,
  },
}));

vi.mock('./email-templates', () => ({
  buildAcknowledgementEmail: buildAcknowledgementEmailMock,
  buildNotificationEmail: buildNotificationEmailMock,
}));

import { MailService } from './mail.service';

describe('MailService', () => {
  beforeEach(() => {
    sendMailMock.mockReset();
    createTransportMock.mockClear();
    buildAcknowledgementEmailMock.mockClear();
    buildNotificationEmailMock.mockClear();
  });

  it('sends acknowledgement and notification emails', async () => {
    sendMailMock.mockResolvedValueOnce({ accepted: ['percy@example.com'] });
    sendMailMock.mockResolvedValueOnce({ accepted: ['notify@example.com'] });

    const service = new MailService();

    await service.sendSubmissionEmails({
      name: 'Percy Masigo',
      email: 'percy@example.com',
      message: 'This is a valid message with enough characters.',
      recaptchaToken: 'long-enough-token-value-for-tests',
      service: 'executive',
    });

    expect(createTransportMock).toHaveBeenCalledTimes(1);
    expect(buildAcknowledgementEmailMock).toHaveBeenCalledTimes(1);
    expect(buildNotificationEmailMock).toHaveBeenCalledTimes(1);
    expect(sendMailMock).toHaveBeenCalledTimes(2);

    expect(sendMailMock).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        to: 'percy@example.com',
      }),
    );

    expect(sendMailMock).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        to: 'notify@example.com',
      }),
    );
  });

  it('throws when one of the smtp sends fails', async () => {
    sendMailMock.mockRejectedValueOnce(new Error('SMTP unavailable'));
    sendMailMock.mockResolvedValueOnce({ accepted: ['notify@example.com'] });

    const service = new MailService();

    await expect(
      service.sendSubmissionEmails({
        name: 'Percy Masigo',
        email: 'percy@example.com',
        message: 'This is a valid message with enough characters.',
        recaptchaToken: 'long-enough-token-value-for-tests',
        service: 'executive',
      }),
    ).rejects.toBeInstanceOf(InternalServerErrorException);
  });
});
