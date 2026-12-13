# TASK 4 – API SECURITY IMPLEMENTATION AND TESTING REPORT

**Internship:** Application Security & API Pentesting  
**Organization:** Datheon  
**Project:** Secure API Development and Security Testing  
**Application ID:** DT-2026-Q5M24  
**Testing Environment:** Localhost (127.0.0.1:3003)  
**Tools Used:** Node.js, JavaScript, OWASP ZAP

---

## 1. Objective

The objective of this task was to develop and test a secure API by implementing security controls such as Personally Identifiable Information (PII) masking, API key authentication, rate limiting, and HTTP security headers.

## 2. Implementation

The following security features were implemented:

1. **PII Masking:** Sensitive user information, including email addresses and phone numbers, is partially hidden before being returned by the public API.
2. **API Key Authentication:** The restricted API requires a valid API key in the `x-api-key` request header.
3. **Rate Limiting:** Limits requests to 10 requests per 60-second window per IP address. The `/health` endpoint is exempt.
4. **HTTP Security Headers:** Implemented headers including `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Cache-Control`, and Content Security Policy.
5. **Error Handling:** Appropriate HTTP status codes are returned for invalid requests and unauthorized access.

## 3. API Endpoints Tested

| Endpoint | Purpose |
|---|---|
| GET /health | Health check |
| GET /api/public/users | Returns masked user information |
| GET /api/restricted | Requires API key authentication |

## 4. Security Testing Results

| Test Case | Expected Result | Actual Result |
|---|---|---|
| Health check | 200 OK | Passed |
| Public users API | 200 OK | Passed |
| PII masking | Sensitive data masked | Passed |
| Missing API key | 401 Unauthorized | Passed |
| Invalid API key | 401 Unauthorized | Passed |
| Valid API key | 200 OK | Passed |
| Rate limiting | 429 Too Many Requests after limit | Passed |
| Security headers | Required headers present | Verified |

## 5. OWASP ZAP Testing

OWASP ZAP was used to send manual HTTP requests to the locally hosted API.

The following activities were performed:

- Tested the health-check endpoint.
- Inspected the public users API response.
- Tested restricted API access without an API key.
- Tested restricted API access with a valid API key.
- Inspected the ZAP Alerts panel.

**Observation:** No alerts were displayed in the ZAP Alerts panel during the manual testing performed. This does not establish that the API is free from vulnerabilities or that a complete automated security assessment was performed.

## 6. Evidence

The following screenshots were captured:

- 01_Health.png
- 02_Public_Users.png
- 03_Unauthorized.png
- 04_Authorized.png
- 05_ZAP_Alerts.png

## 7. Limitations

- The application was tested in a local environment.
- The API key is a demonstration key.
- Rate-limiting information is stored in memory.
- The implementation is a security-learning exercise and is not production-ready.
- ZAP testing was limited to manual requests and inspection.

## 8. Conclusion

This task provided practical experience in secure API development and application security testing. The implementation demonstrated PII masking, API key authentication, rate limiting, HTTP security headers, and appropriate error handling.

Manual testing confirmed the expected responses for the tested scenarios. OWASP ZAP was used to inspect the API's HTTP responses and available security alerts.

**Tools:** Node.js | JavaScript | OWASP ZAP
