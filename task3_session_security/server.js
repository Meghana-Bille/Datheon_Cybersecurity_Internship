
const http = require("http");
const crypto = require("crypto");

const PORT = 3002;
const SECRET = crypto.randomBytes(32).toString("hex");

const invalidTokens = new Set();
const loginAttempts = new Map();

const MAX_ATTEMPTS = 5;
const LOCK_TIME = 60 * 1000;

// Generate JWT
function createToken(userId) {
    const header = Buffer.from(
        JSON.stringify({ alg: "HS256", typ: "JWT" })
    ).toString("base64url");

    const payload = Buffer.from(
        JSON.stringify({
            userId,
            exp: Math.floor(Date.now() / 1000) + 300
        })
    ).toString("base64url");

    const data = `${header}.${payload}`;

    const signature = crypto
        .createHmac("sha256", SECRET)
        .update(data)
        .digest("base64url");

    return `${data}.${signature}`;
}

// Verify JWT
function verifyToken(token) {
    const parts = token.split(".");

    if (parts.length !== 3) return null;

    const [header, payload, signature] = parts;

    let decodedHeader;
    let decodedPayload;
    let actual;

    try {
        decodedHeader = JSON.parse(
            Buffer.from(header, "base64url").toString()
        );

        decodedPayload = JSON.parse(
            Buffer.from(payload, "base64url").toString()
        );

        actual = Buffer.from(signature, "base64url");
    } catch {
        return null;
    }

    if (decodedHeader.alg !== "HS256" ||
        decodedHeader.typ !== "JWT") {
        return null;
    }

    const expected = crypto
        .createHmac("sha256", SECRET)
        .update(`${header}.${payload}`)
        .digest();

    if (actual.length !== expected.length ||
        !crypto.timingSafeEqual(actual, expected)) {
        return null;
    }

    if (!decodedPayload.userId ||
        !Number.isInteger(decodedPayload.exp) ||
        decodedPayload.exp <= Math.floor(Date.now() / 1000)) {
        return null;
    }

    if (invalidTokens.has(token)) return null;

    return decodedPayload;
}

// Read session cookie
function getToken(req) {
    const cookie = req.headers.cookie || "";
    const match = cookie.match(/(?:^|;\s*)session=([^;]+)/);

    return match ? match[1] : "";
}

// Security headers
function setSecurityHeaders(res) {
    res.setHeader("Content-Type", "application/json");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader(
        "Content-Security-Policy",
        "default-src 'none'; frame-ancestors 'none'"
    );
}

// HTTP server
const server = http.createServer((req, res) => {

    setSecurityHeaders(res);

    // LOGIN
    if (req.method === "GET" && req.url === "/login") {

        const ip = req.socket.remoteAddress;
        const now = Date.now();

        let attempts = loginAttempts.get(ip) || {
            count: 0,
            lockedUntil: 0
        };

        // Check lock period
        if (now < attempts.lockedUntil) {
            res.statusCode = 429;

            return res.end(JSON.stringify({
                message: "Too many login attempts. Try again later."
            }));
        }

        // Reset attempts after lock period
        if (attempts.lockedUntil && now >= attempts.lockedUntil) {
            attempts = {
                count: 0,
                lockedUntil: 0
            };
        }

        attempts.count++;

        // Block after five attempts
        if (attempts.count > MAX_ATTEMPTS) {
            attempts.lockedUntil = now + LOCK_TIME;
            loginAttempts.set(ip, attempts);

            res.statusCode = 429;

            return res.end(JSON.stringify({
                message: "Login temporarily blocked."
            }));
        }

        loginAttempts.set(ip, attempts);

        // Demo login: no real password verification
        const token = createToken("101");

        res.setHeader(
            "Set-Cookie",
            `session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=300`
        );

        return res.end(JSON.stringify({
            message: "Login successful"
        }));
    }

    // PROFILE
    if (req.method === "GET" && req.url === "/profile") {

        const token = getToken(req);
        const user = verifyToken(token);

        if (!user) {
            res.statusCode = 401;

            return res.end(JSON.stringify({
                message: "Invalid or expired session"
            }));
        }

        return res.end(JSON.stringify({
            message: "Access granted",
            userId: user.userId
        }));
    }

    // LOGOUT
    if (req.method === "GET" && req.url === "/logout") {

        const token = getToken(req);

        if (token) {
            invalidTokens.add(token);
        }

        res.setHeader(
            "Set-Cookie",
            "session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0"
        );

        return res.end(JSON.stringify({
            message: "Logged out successfully"
        }));
    }

    // UNKNOWN ROUTE
    res.statusCode = 404;

    res.end(JSON.stringify({
        message: "Route not found"
    }));
});

// Start server
server.listen(PORT, "127.0.0.1", () => {
    console.log(`Session security server running on port ${PORT}`);
});