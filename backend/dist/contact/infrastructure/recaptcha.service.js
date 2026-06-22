"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecaptchaService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
const app_config_1 = require("../../common/config/app.config");
let RecaptchaService = class RecaptchaService {
    async verify(token, remoteIp) {
        const form = new URLSearchParams();
        form.set('secret', app_config_1.appConfig.recaptchaSecretKey);
        form.set('response', token);
        if (remoteIp) {
            form.set('remoteip', remoteIp);
        }
        const { data } = await axios_1.default.post('https://www.google.com/recaptcha/api/siteverify', form.toString(), {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            timeout: 5000,
        });
        if (!data.success) {
            throw new common_1.BadRequestException('Verification failed. Please try again.');
        }
        if (data.action !== app_config_1.appConfig.recaptchaExpectedAction) {
            throw new common_1.BadRequestException('Invalid verification action.');
        }
        if (data.score < app_config_1.appConfig.recaptchaMinScore) {
            throw new common_1.BadRequestException('Submission blocked. Please retry.');
        }
    }
};
exports.RecaptchaService = RecaptchaService;
exports.RecaptchaService = RecaptchaService = __decorate([
    (0, common_1.Injectable)()
], RecaptchaService);
//# sourceMappingURL=recaptcha.service.js.map