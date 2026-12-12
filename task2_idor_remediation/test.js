
const baseURL = "http://127.0.0.1:3001/api/user";

async function runTest(name, token, userId, expectedStatus) {
    const response = await fetch(`${baseURL}?userId=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const result = response.status === expectedStatus;

    console.log(
        `${result ? "PASS" : "FAIL"}: ${name} | Expected: ${expectedStatus} | Received: ${response.status}`
    );
}

async function runTests() {
    console.log("Starting IDOR security tests...\n");

    await runTest(
        "User A accesses own data",
        "token-user-a",
        101,
        200
    );

    await runTest(
        "User A cannot access User B",
        "token-user-a",
        102,
        403
    );

    await runTest(
        "Invalid token is rejected",
        "invalid-token",
        101,
        401
    );

    console.log("\nTesting completed.");
}

runTests().catch(console.error);
