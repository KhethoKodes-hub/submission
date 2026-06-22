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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactSubmissionDto = exports.allowedServices = void 0;
const class_validator_1 = require("class-validator");
exports.allowedServices = ['executive', 'transformation', 'relationship', 'leadership'];
class ContactSubmissionDto {
}
exports.ContactSubmissionDto = ContactSubmissionDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(2, 80),
    (0, class_validator_1.Matches)(/^[a-zA-Z .'-]+$/),
    __metadata("design:type", String)
], ContactSubmissionDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.Length)(5, 180),
    __metadata("design:type", String)
], ContactSubmissionDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(exports.allowedServices),
    __metadata("design:type", Object)
], ContactSubmissionDto.prototype, "service", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 3000),
    __metadata("design:type", String)
], ContactSubmissionDto.prototype, "message", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 10000),
    __metadata("design:type", String)
], ContactSubmissionDto.prototype, "recaptchaToken", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(0, 0),
    __metadata("design:type", String)
], ContactSubmissionDto.prototype, "companyWebsite", void 0);
//# sourceMappingURL=contact-submission.dto.js.map