# API Contract

Contact endpoint consumed by the frontend form.

## Endpoint

- Method: `POST`
- Path: `/api/contact`
- Content-Type: `application/json`

Implementation:

- `backend/src/contact/presentation/contact.controller.ts`

## Request Body

Source DTO: `backend/src/contact/dto/contact-submission.dto.ts`

| Field | Type | Required | Rules |
|---|---|---|---|
| `name` | string | Yes | length 2-80, regex `^[a-zA-Z .'-]+$` |
| `email` | string | Yes | valid email, length 5-180 |
| `service` | string | No | one of `executive`, `transformation`, `relationship`, `leadership` |
| `message` | string | Yes | length 20-3000 |
| `recaptchaToken` | string | Yes | length 20-10000 |
| `companyWebsite` | string | No | must be empty (honeypot) |

Validation is strict (unknown fields are rejected).

## Success Response

Status: `200 OK`

```json
{
  "success": true,
  "message": "Submission received."
}
```

## Error Responses

- `400 Bad Request`
  - validation failure
  - honeypot field populated
  - recaptcha verification failure
- `429 Too Many Requests`
  - throttling triggered

## Example Request

```json
{
  "name": "Jordan Smith",
  "email": "jordan@example.com",
  "service": "executive",
  "message": "I want to schedule leadership coaching for my management team.",
  "recaptchaToken": "demo-token-value-1234567890",
  "companyWebsite": ""
}
```
