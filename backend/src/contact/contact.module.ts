import { Module } from '@nestjs/common';
import { ContactController } from './presentation/contact.controller';
import { ContactService } from './application/contact.service';
import { MailService } from './infrastructure/mail.service';
import { RecaptchaService } from './infrastructure/recaptcha.service';

@Module({
  controllers: [ContactController],
  providers: [ContactService, RecaptchaService, MailService],
})
export class ContactModule {}
