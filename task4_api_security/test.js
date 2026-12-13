
const assert = require("assert");

const BASE_URL = "http://127.0.0.1:3003";

async function runTests() {

    console.log("\nStarting Task 4 API Security Tests...\n");

    // Test 1: Public health endpoint
    const health = await fetch(`${BASE_URL}/health`);

    assert.strictEqual(health.status, 200);

    console.log("PASS: Public health endpoint");

    // Test 2: PII masking
    const publicResponse = await fetch(
        `${BASE_URL}/api/public/users`
    );

    assert.strictEqual(publicResponse.status, 200);

    const publicData = await publicResponse.json();

    assert.ok(publicData.users.length > 0);

    assert.ok(publicData.users[0].email.includes("***"));
    assert.ok(publicData.users[0].phone.includes("******"));

    console.log("PASS: PII masking");

    // Test 3: Missing API key
    const unauthorized = await fetch(
        `${BASE_URL}/api/restricted`
    );

    assert.strictEqual(unauthorized.status, 401);

    console.log("PASS: Missing API key rejected");

    // Test 4: Invalid API key
    const invalidKey = await fetch(
        `${BASE_URL}/api/restricted`,
        {
            headers: {
                "x-api-key": "wrong-key"
            }
        }
    );

    assert.strictEqual(invalidKey.status, 401);

    console.log("PASS: Invalid API key rejected");

    // Test 5: Valid API key
    const authorized = await fetch(
        `${BASE_URL}/api/restricted`,
        {
            headers: {
                "x-api-key": "demo-secret-key-123"
            }
        }
    );

    assert.strictEqual(authorized.status, 200);

    console.log("PASS: Valid API key accepted");

    // Test 6: Security headers
    assert.strictEqual(
        health.headers.get("x-content-type-options"),
        "nosniff"
    );

    assert.strictEqual(
        health.headers.get("x-frame-options"),
        "DENY"
    );

    console.log("PASS: Security headers");

    console.log("\nAll six tests passed successfully!");
}

runTests().catch(error => {
    console.error("\nTEST FAILED:", error.message);
    process.exitCode = 1;
});
