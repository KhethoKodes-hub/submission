import { allowedServices, ContactSubmissionDto } from '../dto/contact-submission.dto';

function normalizeText(value: string): string {
  return value
    .normalize('NFKC')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/[<>]/g, '')
    .trim();
}

function normalizeEmail(value: string): string {
  // Keep address characters intact and only normalize Unicode + casing.
  return value.normalize('NFKC').trim().toLowerCase();
}

export function sanitizePayload(payload: ContactSubmissionDto): ContactSubmissionDto {
  const normalizedService = payload.service ? normalizeText(payload.service) : undefined;
  const safeService = normalizedService && allowedServices.includes(normalizedService as (typeof allowedServices)[number])
    ? (normalizedService as (typeof allowedServices)[number])
    : undefined;

  return {
    ...payload,
    name: normalizeText(payload.name),
    email: normalizeEmail(payload.email),
    message: normalizeText(payload.message),
    service: safeService,
    recaptchaToken: payload.recaptchaToken.trim(),
    companyWebsite: payload.companyWebsite ? normalizeText(payload.companyWebsite) : undefined,
  };
}
