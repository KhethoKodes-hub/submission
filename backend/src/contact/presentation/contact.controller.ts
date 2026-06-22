import { Body, Controller, HttpCode, Ip, Post } from '@nestjs/common';
import { ContactSubmissionDto } from '../dto/contact-submission.dto';
import { ContactService } from '../application/contact.service';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @HttpCode(200)
  async submit(@Body() payload: ContactSubmissionDto, @Ip() ip: string) {
    await this.contactService.submit(payload, ip);
    return { success: true, message: 'Submission received.' };
  }
}
