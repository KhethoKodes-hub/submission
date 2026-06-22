"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildAcknowledgementEmail = buildAcknowledgementEmail;
exports.buildNotificationEmail = buildNotificationEmail;
const mjml_1 = __importDefault(require("mjml"));
const brand = {
    black: '#0a0a0a',
    charcoal: '#111214',
    gold: '#c9a84c',
    goldLight: '#e2c97a',
    white: '#f5f3ef',
    whiteSoft: '#d8d4cc',
    textDim: '#7a7870',
};
function escapeHtml(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}
async function render(mjml) {
    const { html, errors } = await (0, mjml_1.default)(mjml, {
        minify: true,
        validationLevel: 'soft',
    });
    if (errors.length > 0) {
        throw new Error('Failed to render MJML email template');
    }
    return html;
}
function baseTemplate(content) {
    return `
<mjml>
  <mj-head>
    <mj-title>Coaching with Percy</mj-title>
    <mj-preview>Empathetic coaching for authentic transformation.</mj-preview>
    <mj-font name="Cormorant Garamond" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&display=swap" />
    <mj-font name="Outfit" href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" />
    <mj-attributes>
      <mj-all font-family="Outfit, Arial, sans-serif" />
      <mj-text color="${brand.whiteSoft}" font-size="15px" line-height="1.65" />
      <mj-button background-color="${brand.gold}" color="${brand.black}" border-radius="4px" font-weight="600" font-size="12px" inner-padding="12px 20px" text-transform="uppercase" letter-spacing="1px" />
      <mj-section background-color="${brand.black}" />
    </mj-attributes>
    <mj-style>
      .brand-heading div { font-family: 'Cormorant Garamond', Georgia, serif !important; }
    </mj-style>
  </mj-head>
  <mj-body background-color="${brand.black}">
    <mj-section padding="26px 0 12px 0">
      <mj-column>
        <mj-text align="center" color="${brand.gold}" font-size="12px" letter-spacing="3px" text-transform="uppercase">Coaching with Percy</mj-text>
      </mj-column>
    </mj-section>
    <mj-section background-color="${brand.charcoal}" border="1px solid #2a2c30" border-radius="12px" padding="26px">
      <mj-column>
        ${content}
      </mj-column>
    </mj-section>
    <mj-section padding="16px 0 28px 0">
      <mj-column>
        <mj-text align="center" color="${brand.textDim}" font-size="12px">
          Kagiso, Krugersdorp, South Africa
        </mj-text>
        <mj-text align="center" color="${brand.textDim}" font-size="11px">
          Empathetic coaching for authentic transformation.
        </mj-text>
      </mj-column>
    </mj-section>
  </mj-body>
</mjml>
`;
}
async function buildAcknowledgementEmail(payload) {
    const safeName = escapeHtml(payload.name);
    const safeMessage = escapeHtml(payload.message);
    const safeService = escapeHtml(payload.service || 'Not selected');
    const subject = 'We received your message | Coaching with Percy';
    const html = await render(baseTemplate(`
      <mj-text css-class="brand-heading" color="${brand.white}" font-size="34px" font-weight="400" line-height="1.1" padding-bottom="4px">
        Message Received
      </mj-text>
      <mj-text color="${brand.gold}" font-size="12px" letter-spacing="2px" text-transform="uppercase" padding-bottom="16px">
        Thank you for reaching out
      </mj-text>
      <mj-text>
        Hi ${safeName},<br/><br/>
        Your message has been safely received. Percy will respond within 48 hours.
      </mj-text>
      <mj-divider border-color="#2f3135" border-width="1px" padding="14px 0" />
      <mj-text color="${brand.white}" font-size="13px" font-weight="600" text-transform="uppercase" letter-spacing="1px">Submission Summary</mj-text>
      <mj-text>
        <strong>Area:</strong> ${safeService}<br/>
        <strong>Message:</strong> ${safeMessage}
      </mj-text>
      <mj-button href="https://www.linkedin.com/in/lionel-percy-masigo-759b9119/" background-color="${brand.gold}" color="${brand.black}">
        Connect on LinkedIn
      </mj-button>
    `));
    const text = [
        `Hi ${payload.name},`,
        '',
        'Thank you for reaching out to Coaching with Percy.',
        'Your message has been received and Percy will respond within 48 hours.',
        '',
        'Submission summary:',
        `Area: ${payload.service || 'Not selected'}`,
        `Message: ${payload.message}`,
        '',
        'Warm regards,',
        'Coaching with Percy',
    ].join('\n');
    return { subject, html, text };
}
async function buildNotificationEmail(payload) {
    const safeName = escapeHtml(payload.name);
    const safeEmail = escapeHtml(payload.email);
    const safeService = escapeHtml(payload.service || 'Not selected');
    const safeMessage = escapeHtml(payload.message);
    const subject = `New contact form submission from ${payload.name}`;
    const html = await render(baseTemplate(`
      <mj-text css-class="brand-heading" color="${brand.white}" font-size="34px" font-weight="400" line-height="1.1" padding-bottom="4px">
        New Contact Submission
      </mj-text>
      <mj-text color="${brand.gold}" font-size="12px" letter-spacing="2px" text-transform="uppercase" padding-bottom="16px">
        Website enquiry alert
      </mj-text>
      <mj-text>
        <strong>Name:</strong> ${safeName}<br/>
        <strong>Email:</strong> ${safeEmail}<br/>
        <strong>Area:</strong> ${safeService}
      </mj-text>
      <mj-divider border-color="#2f3135" border-width="1px" padding="14px 0" />
      <mj-text color="${brand.white}" font-size="13px" font-weight="600" text-transform="uppercase" letter-spacing="1px">Message</mj-text>
      <mj-text>${safeMessage}</mj-text>
      <mj-button href="mailto:${safeEmail}" background-color="${brand.gold}" color="${brand.black}">
        Reply to Client
      </mj-button>
    `));
    const text = [
        'A new contact form submission was received:',
        '',
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Area: ${payload.service || 'Not selected'}`,
        '',
        'Message:',
        payload.message,
    ].join('\n');
    return { subject, html, text };
}
//# sourceMappingURL=email-templates.js.map