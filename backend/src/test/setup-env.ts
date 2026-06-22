const defaults: Record<string, string> = {
  NODE_ENV: 'test',
  PORT: '3000',
  ALLOWED_ORIGIN: 'http://localhost:8081',
  CONTACT_NOTIFICATION_EMAIL: 'notify@example.com',
  MAIL_FROM: 'Coaching with Percy',
  MAIL_REPLY_TO: 'reply@example.com',
  SMTP_HOST: 'smtp.example.com',
  SMTP_PORT: '465',
  SMTP_SECURE: 'true',
  SMTP_USER: 'noreply@example.com',
  SMTP_PASS: 'test-password',
  RECAPTCHA_SECRET_KEY: 'test-secret-key',
  RECAPTCHA_MIN_SCORE: '0.5',
  RECAPTCHA_EXPECTED_ACTION: 'contact_submit',
  THROTTLE_LIMIT: '5',
  THROTTLE_TTL_MS: '60000',
};

for (const [key, value] of Object.entries(defaults)) {
  if (!process.env[key]) {
    process.env[key] = value;
  }
}
