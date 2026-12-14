# Task 1 – Reconnaissance and IDOR Vulnerability Analysis

## 1. Objective

The objective of this task is to understand API reconnaissance, inspect HTTP requests and responses, identify an Insecure Direct Object Reference (IDOR) vulnerability, and document the security weakness in a controlled local environment.

## 2. Project Overview

A simple Node.js HTTP API was developed using dummy user information to demonstrate an IDOR vulnerability.

The application allows users to retrieve information using a user ID passed through a URL query parameter.

**Local application URL:** `http://127.0.0.1:3000`

**API Endpoint:** `GET /api/user?userId=<user_id>`

## 3. Technologies Used

- JavaScript
- Node.js
- HTTP module
- URL module
- Visual Studio Code
- Web Browser / Developer Tools

## 4. Application Structure

```text
task1_reconnaissance/
├── README.md
└── server.js
```

## 5. Vulnerability Description

**Vulnerability:** Insecure Direct Object Reference (IDOR)

The application retrieves user information directly using the supplied `userId` parameter.

The server does not implement authentication or verify whether the requester is authorized to access the requested user's information.

As a result, changing the user ID in the URL allows access to another user's dummy information.

## 6. Practical Testing

### Test Case 1 – Access User A

**Request:**
```http
GET /api/user?userId=101
```

**Expected response:** HTTP 200 OK

**Observed result:** User A's dummy information was returned.

### Test Case 2 – Access User B

**Request:**
```http
GET /api/user?userId=102
```

**Expected response:** HTTP 200 OK

**Observed result:** User B's dummy information was returned.

### Test Case 3 – Invalid User ID

**Request:**
```http
GET /api/user?userId=999
```

**Observed result:** HTTP 404 Not Found with the message `User not found`.

## 7. Root Cause

The application uses the supplied user ID to retrieve records without checking the identity and permissions of the requester.

The missing authentication and object-level authorization checks create the IDOR vulnerability.

## 8. Recommended Remediation

- Implement proper user authentication.
- Verify ownership or access permissions for every requested object.
- Apply server-side authorization checks.
- Avoid relying on user-supplied object identifiers as proof of authorization.
- Include negative authorization test cases.

## 9. Learning Outcomes

- Understanding API endpoints and URL parameters.
- Inspecting HTTP requests and responses.
- Recognizing IDOR vulnerabilities.
- Understanding the importance of object-level authorization.
- Documenting security findings and remediation recommendations.

## 10. Security Disclaimer

This application is intentionally vulnerable and was developed exclusively for educational testing using dummy data on localhost.

No production systems or real user information were tested.