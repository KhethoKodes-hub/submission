"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizePayload = sanitizePayload;
const contact_submission_dto_1 = require("../dto/contact-submission.dto");
function normalizeText(value) {
    return value
        .normalize('NFKC')
        .replace(/[\u0000-\u001F\u007F]/g, ' ')
        .replace(/\s+/g, ' ')
        .replace(/[<>]/g, '')
        .trim();
}
function normalizeEmail(value) {
    // Keep address characters intact and only normalize Unicode + casing.
    return value.normalize('NFKC').trim().toLowerCase();
}
function sanitizePayload(payload) {
    const normalizedService = payload.service ? normalizeText(payload.service) : undefined;
    const safeService = normalizedService && contact_submission_dto_1.allowedServices.includes(normalizedService)
        ? normalizedService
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
//# sourceMappingURL=sanitize.js.map