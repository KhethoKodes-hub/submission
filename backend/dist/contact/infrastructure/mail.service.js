"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var MailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const nodemailer_1 = __importDefault(require("nodemailer"));
const app_config_1 = require("../../common/config/app.config");
const email_templates_1 = require("./email-templates");
let MailService = MailService_1 = class MailService {
    constructor() {
        this.logger = new common_1.Logger(MailService_1.name);
        this.transporter = nodemailer_1.default.createTransport({
            host: app_config_1.appConfig.smtpHost,
            port: app_config_1.appConfig.smtpPort,
            secure: app_config_1.appConfig.smtpSecure,
            auth: {
                user: app_config_1.appConfig.smtpUser,
                pass: app_config_1.appConfig.smtpPass,
            },
        });
    }
    getFromAddress() {
        const configuredFrom = app_config_1.appConfig.mailFrom.trim();
        if (configuredFrom.includes('<') || configuredFrom.includes('@')) {
            return configuredFrom;
        }
        return `${configuredFrom} <${app_config_1.appConfig.smtpUser}>`;
    }
    formatErrorReason(reason) {
        if (reason instanceof Error) {
            return reason.message;
        }
        if (typeof reason === 'object' && reason !== null) {
            return JSON.stringify(reason);
        }
        return String(reason);
    }
    async sendSubmissionEmails(payload) {
        const acknowledgementEmail = await (0, email_templates_1.buildAcknowledgementEmail)(payload);
        const notificationEmail = await (0, email_templates_1.buildNotificationEmail)(payload);
        const fromAddress = this.getFromAddress();
        const acknowledgement = this.transporter.sendMail({
            from: fromAddress,
            to: payload.email,
            replyTo: app_config_1.appConfig.mailReplyTo,
            subject: acknowledgementEmail.subject,
            text: acknowledgementEmail.text,
            html: acknowledgementEmail.html,
        });
        const notification = this.transporter.sendMail({
            from: fromAddress,
            to: app_config_1.appConfig.contactNotificationEmail,
            replyTo: payload.email,
            subject: notificationEmail.subject,
            text: notificationEmail.text,
            html: notificationEmail.html,
        });
        const settled = await Promise.allSettled([acknowledgement, notification]);
        const rejected = settled.filter((result) => result.status === 'rejected');
        if (rejected.length > 0) {
            rejected.forEach((result, index) => {
                this.logger.error(`SMTP send failed for message #${index + 1}: ${this.formatErrorReason(result.reason)}`);
            });
            throw new common_1.InternalServerErrorException('Unable to deliver email at this time.');
        }
    }
};
exports.MailService = MailService;
exports.MailService = MailService = MailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], MailService);
//# sourceMappingURL=mail.service.js.map