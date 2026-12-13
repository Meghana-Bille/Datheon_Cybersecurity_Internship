
## 7. Security Testing and Results

### Tools Used
- Node.js
- JavaScript
- OWASP ZAP

### Testing Results

| Test | Expected Result | Status |
|---|---|---|
| Health endpoint | 200 OK | Passed |
| Public users endpoint | 200 OK | Passed |
| PII masking | Sensitive data hidden | Passed |
| Missing API key | 401 Unauthorized | Passed |
| Invalid API key | 401 Unauthorized | Passed |
| Valid API key | 200 OK | Passed |
| Rate limiting | 429 Too Many Requests | Passed |
| Security headers | Required headers present | Verified |

### OWASP ZAP Observations

Manual HTTP requests were sent using OWASP ZAP Requester.

- Health endpoint tested.
- Public users endpoint tested.
- Restricted endpoint tested with and without an API key.
- ZAP Alerts panel displayed no alerts during the manual testing performed.

### Limitations

- Testing was performed on localhost.
- API key is a demonstration key.
- Rate limiting uses in-memory storage.
- No complete automated security audit was performed.

### Conclusion

The API successfully demonstrated PII masking, API key authentication, rate limiting, HTTP security headers, and appropriate HTTP response handling.
