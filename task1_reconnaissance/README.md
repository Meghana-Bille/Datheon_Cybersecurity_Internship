
# Datheon Cybersecurity Internship

## Task 1: Black-Box Reconnaissance & URL Parameter Fuzzing

### Objective
Understand how URL parameters work and learn how an IDOR (Insecure Direct Object Reference) vulnerability can expose another user's information.

### Tools
- Visual Studio Code
- Node.js
- Google Chrome
- Browser Developer Tools
- cURL

### Learning Plan
1. Understand API endpoints and URL parameters.
2. Inspect HTTP requests and responses.
3. Identify the IDOR vulnerability in a local practice application.
4. Document the vulnerability.
5. Prepare a responsible vulnerability disclosure report.

### Practice Environment
A local Node.js API using dummy user data.

**Note:** All security testing will be performed only on the local practice application.


## Practical Testing Results

### Test 1: Access User A
- Request: GET /api/user?userId=101
- Response: HTTP 200 OK
- Result: User A's dummy information was returned.

### Test 2: Access User B
- Request: GET /api/user?userId=102
- Response: HTTP 200 OK
- Result: User B's dummy information was returned.

### Security Observation
Changing the userId parameter allowed access to another user's information without authentication or ownership verification.

### Identified Vulnerability
Insecure Direct Object Reference (IDOR) / Broken Object Level Authorization (BOLA).

### Environment
Local Node.js practice API using dummy data.
### Network Inspection Evidence

- Request Method: GET
- Request URL: http://127.0.0.1:3000/api/user?userId=101
- Status Code: 200 OK
- Remote Address: 127.0.0.1:3000
- Content-Type: application/json

### Observation
The API accepts the userId query parameter and returns
the corresponding user's information successfully.
## URL Parameter Fuzzing Results

| Test | Input | HTTP Status | Observation |
|---|---|---|---|
| 1 | userId=101 | 200 OK | User A data returned |
| 2 | userId=102 | 200 OK | User B data returned |
| 3 | userId=999 | 404 Not Found | User does not exist |
| 4 | No userId | 404 Not Found | Missing parameter |

### Conclusion
The API returns user information based only on the supplied
userId parameter. It does not verify authentication or
resource ownership.