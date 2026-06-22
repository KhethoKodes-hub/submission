import 'dotenv/config';

type RequiredEnv =
  | 'PORT'
  | 'ALLOWED_ORIGIN'
  | 'CONTACT_NOTIFICATION_EMAIL'
  | 'MAIL_FROM'
  | 'MAIL_REPLY_TO'
  | 'SMTP_HOST'
  | 'SMTP_PORT'
  | 'SMTP_SECURE'
  | 'SMTP_USER'
  | 'SMTP_PASS'
  | 'RECAPTCHA_SECRET_KEY';

function requireEnv(key: RequiredEnv): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function toNumber(value: string, key: string): number {
  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error(`Environment variable ${key} must be a number`);
  }
  return parsed;
}

function toBoolean(value: string): boolean {
  return value.toLowerCase() === 'true';
}

function parseOrigins(value: string): string[] {
  return value.split(',').map(origin => origin.trim());
}

const recaptchaMinScoreRaw = process.env.RECAPTCHA_MIN_SCORE ?? '0.5';
const recaptchaMinScore = Number(recaptchaMinScoreRaw);
if (Number.isNaN(recaptchaMinScore) || recaptchaMinScore < 0 || recaptchaMinScore > 1) {
  throw new Error('RECAPTCHA_MIN_SCORE must be between 0 and 1');
}

export const appConfig = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: toNumber(requireEnv('PORT'), 'PORT'),
  allowedOrigins: parseOrigins(requireEnv('ALLOWED_ORIGIN')),
  contactNotificationEmail: requireEnv('CONTACT_NOTIFICATION_EMAIL'),
  mailFrom: requireEnv('MAIL_FROM'),
  mailReplyTo: requireEnv('MAIL_REPLY_TO'),
  smtpHost: requireEnv('SMTP_HOST'),
  smtpPort: toNumber(requireEnv('SMTP_PORT'), 'SMTP_PORT'),
  smtpSecure: toBoolean(requireEnv('SMTP_SECURE')),
  smtpUser: requireEnv('SMTP_USER'),
  smtpPass: requireEnv('SMTP_PASS'),
  recaptchaSecretKey: requireEnv('RECAPTCHA_SECRET_KEY'),
  recaptchaMinScore,
  recaptchaExpectedAction: process.env.RECAPTCHA_EXPECTED_ACTION ?? 'contact_submit',
  throttleLimit: toNumber(process.env.THROTTLE_LIMIT ?? '5', 'THROTTLE_LIMIT'),
  throttleTtlMs: toNumber(process.env.THROTTLE_TTL_MS ?? '60000', 'THROTTLE_TTL_MS'),
};
