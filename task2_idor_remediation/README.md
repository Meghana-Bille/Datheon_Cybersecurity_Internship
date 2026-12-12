
# Task 2: IDOR/BOLA Remediation

## 1. Objective
To prevent unauthorised access to user resources by implementing authentication and resource ownership checks.

## 2. Security Improvements

- Added simulated session-token authentication.
- Validated the Authorization header.
- Identified the authenticated user.
- Implemented resource ownership verification.
- Returned appropriate HTTP status codes.

## 3. Testing Results

| Test | Description | Status | Result |
|---|---|---|---|
| A | User A accesses own data | 200 OK | Passed |
| B | User A accesses User B data | 403 Forbidden | Passed |
| C | Invalid token | Not tested yet | Pending |

## 4. Security Controls

- 401 Unauthorized: Missing or invalid authentication.
- 403 Forbidden: Authenticated user does not own the requested resource.
- 404 Not Found: Requested user does not exist.

## 5. Conclusion

The API was modified to verify authentication and resource ownership before returning user information.

The ownership check successfully prevented User A from accessing User B's data in the local practice environment.

Note: Session tokens are simulated for educational purposes and are not production-grade authentication.
## Git Development Notes

- Created a separate branch named `task2-idor-remediation`.
- Implemented authentication using simulated Bearer tokens.
- Added resource ownership verification.
- Verified that users cannot access another user's data.
- Automated tests cover successful access, unauthorized access, and invalid tokens.

## Test Results

| Test Case | Expected Result | Status |
|---|---|---|
| User accesses own data | 200 OK | PASS |
| User accesses another user's data | 403 Forbidden | PASS |
| Invalid authentication token | 401 Unauthorized | PASS |
