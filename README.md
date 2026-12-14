# Datheon Cybersecurity Internship

A hands-on cybersecurity internship project focused on web application security, API security, vulnerability identification, remediation, and security testing.

## About the Project

This repository contains practical security exercises completed as part of the Datheon Cybersecurity Internship. The work uses locally hosted demonstration applications and intentionally simplified test scenarios to understand common web application security risks and their mitigation.

## Tasks Completed

### Task 1 – Reconnaissance and IDOR Vulnerability Analysis
- Created a local demonstration application.
- Explored API endpoints and HTTP responses.
- Identified an Insecure Direct Object Reference (IDOR) vulnerability in the demo application.
- Documented the vulnerability and observed behaviour.

### Task 2 – IDOR Remediation
- Implemented authentication and ownership checks.
- Used bearer-token authentication in the local demonstration.
- Tested authorized and unauthorized access scenarios.
- Verified expected HTTP responses, including 200, 401 and 403.

### Task 3 – Session Security
- Implemented a demonstration session-management workflow.
- Explored JWT-based authentication and token expiry.
- Implemented logout and token invalidation.
- Added security-related HTTP headers and basic login rate limiting.
- Tested login, profile access and logout behaviour.

### Task 4 – API Security Testing
- Developed a local API security demonstration.
- Implemented API-key authentication for a restricted endpoint.
- Applied masking to sensitive user information.
- Added rate limiting and security headers.
- Documented API endpoints using OpenAPI.
- Performed manual testing using OWASP ZAP.

## Technologies and Tools

- JavaScript
- Node.js
- HTTP APIs
- Git and GitHub
- Visual Studio Code
- Postman / browser-based HTTP testing
- OWASP ZAP
- OpenAPI

## Repository Structure

```text
Datheon_Cybersecurity_Internship/
│
├── task1_reconnaissance/
├── task2_idor_remediation/
├── task3_session_security/
├── task4_api_security/
│
└── reports/
    ├── Task1_IDOR_Vulnerability_Report.md
    ├── Task2_IDOR_Remediation.patch
    ├── Task4_API_Security_Testing_Report.md
    └── Task4_ZAP_Evidence/
```

Each task folder contains its implementation and supporting documentation.

## Testing and Evidence

Testing was performed against locally hosted demonstration applications using controlled test data.

The reports folder contains vulnerability documentation, remediation evidence and screenshots from manual API testing with OWASP ZAP.

## Important Security Note

All applications in this repository are educational demonstrations intended for local testing. They are not production-ready security implementations.

Testing should only be performed on systems for which explicit authorization has been granted. No claim is made that Datheon's production systems were tested.

## Learning Outcomes

- Understanding web application reconnaissance.
- Identifying and mitigating IDOR vulnerabilities.
- Learning authentication and session-management concepts.
- Understanding API-key authentication and access control.
- Applying basic API security testing techniques.
- Documenting security findings and test evidence.

---

**Project:** Datheon Cybersecurity Internship  
**Focus Areas:** Application Security | API Security | Ethical Hacking