"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const email_templates_1 = require("../contact/infrastructure/email-templates");
const sampleSubmission = {
    name: 'Sample Client',
    email: 'sample.client@example.com',
    service: 'executive',
    message: 'I would like to explore executive coaching support for decision-making clarity and leadership presence in a high-pressure environment.',
    recaptchaToken: 'preview-token-not-used',
};
function ensureDir(dirPath) {
    if (!fs_1.default.existsSync(dirPath)) {
        fs_1.default.mkdirSync(dirPath, { recursive: true });
    }
}
function writeFile(filePath, content) {
    fs_1.default.writeFileSync(filePath, content, 'utf8');
}
async function run() {
    const root = process.cwd();
    const outDir = path_1.default.join(root, 'previews');
    ensureDir(outDir);
    const acknowledgement = await (0, email_templates_1.buildAcknowledgementEmail)(sampleSubmission);
    const notification = await (0, email_templates_1.buildNotificationEmail)(sampleSubmission);
    writeFile(path_1.default.join(outDir, 'acknowledgement.html'), acknowledgement.html);
    writeFile(path_1.default.join(outDir, 'acknowledgement.txt'), acknowledgement.text);
    writeFile(path_1.default.join(outDir, 'notification.html'), notification.html);
    writeFile(path_1.default.join(outDir, 'notification.txt'), notification.text);
    // eslint-disable-next-line no-console
    console.log('Email previews generated in:', outDir);
}
run().catch((error) => {
    // eslint-disable-next-line no-console
    console.error('Failed to generate email previews:', error);
    process.exit(1);
});
//# sourceMappingURL=preview-emails.js.map