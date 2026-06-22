import fs from 'fs';
import path from 'path';
import { buildAcknowledgementEmail, buildNotificationEmail } from '../contact/infrastructure/email-templates';
import { ContactSubmissionDto } from '../contact/dto/contact-submission.dto';

const sampleSubmission: ContactSubmissionDto = {
  name: 'Sample Client',
  email: 'sample.client@example.com',
  service: 'executive',
  message:
    'I would like to explore executive coaching support for decision-making clarity and leadership presence in a high-pressure environment.',
  recaptchaToken: 'preview-token-not-used',
};

function ensureDir(dirPath: string): void {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function writeFile(filePath: string, content: string): void {
  fs.writeFileSync(filePath, content, 'utf8');
}

async function run(): Promise<void> {
  const root = process.cwd();
  const outDir = path.join(root, 'previews');

  ensureDir(outDir);

  const acknowledgement = await buildAcknowledgementEmail(sampleSubmission);
  const notification = await buildNotificationEmail(sampleSubmission);

  writeFile(path.join(outDir, 'acknowledgement.html'), acknowledgement.html);
  writeFile(path.join(outDir, 'acknowledgement.txt'), acknowledgement.text);
  writeFile(path.join(outDir, 'notification.html'), notification.html);
  writeFile(path.join(outDir, 'notification.txt'), notification.text);

  // eslint-disable-next-line no-console
  console.log('Email previews generated in:', outDir);
}

run().catch((error: unknown) => {
  // eslint-disable-next-line no-console
  console.error('Failed to generate email previews:', error);
  process.exit(1);
});
