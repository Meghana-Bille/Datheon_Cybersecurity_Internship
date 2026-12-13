
const http = require("http");

const PORT = 3003;

// Demo API key (set a different value through an environment variable)
const API_KEY = process.env.API_KEY || "demo-secret-key-123";

// Sample user data
const users = [
    {
        id: 101,
        name: "User A",
        email: "usera@example.com",
        phone: "9876543210"
    },
    {
        id: 102,
        name: "User B",
        email: "userb@example.com",
        phone: "9123456780"
    }
];

// Rate limiting configuration
const MAX_REQUESTS = 10;
const WINDOW_TIME = 60 * 1000;

const requestCounts = new Map();

// Mask email addresses
function maskEmail(email) {
    const [name, domain] = email.split("@");

    if (!domain) return "***";

    return name[0] + "***@" + domain;
}

// Mask phone numbers
function maskPhone(phone) {
    return phone.slice(0, 2) + "******" + phone.slice(-2);
}

// Apply security headers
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

// Rate limiter
function checkRateLimit(ip) {
    const now = Date.now();

    let record = requestCounts.get(ip);

    if (!record || now - record.startTime >= WINDOW_TIME) {
        record = {
            count: 0,
            startTime: now
        };
    }

    record.count++;

    requestCounts.set(ip, record);

    return record.count <= MAX_REQUESTS;
}

// Send JSON response
function sendResponse(res, statusCode, data) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(data, null, 2));
}

// Create HTTP server
const server = http.createServer((req, res) => {

    setSecurityHeaders(res);

    const url = new URL(req.url, `http://${req.headers.host}`);

    const ip = req.socket.remoteAddress;

    // PUBLIC HEALTH ENDPOINT
    if (req.method === "GET" && url.pathname === "/health") {
        return sendResponse(res, 200, {
            message: "API server is running",
            status: "healthy"
        });
    }

    // RATE LIMITING
    if (!checkRateLimit(ip)) {
        res.setHeader("Retry-After", "60");

        return sendResponse(res, 429, {
            error: "Too many requests",
            message: "Please try again later"
        });
    }

    // PUBLIC PROFILE ENDPOINT WITH PII MASKING
    if (req.method === "GET" && url.pathname === "/api/public/users") {

        const safeUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            email: maskEmail(user.email),
            phone: maskPhone(user.phone)
        }));

        return sendResponse(res, 200, {
            message: "Public user information",
            users: safeUsers
        });
    }

    // PROTECTED ENDPOINT
    if (req.method === "GET" && url.pathname === "/api/restricted") {

        const suppliedKey = req.headers["x-api-key"];

        if (!suppliedKey || suppliedKey !== API_KEY) {
            return sendResponse(res, 401, {
                error: "Unauthorized",
                message: "A valid API key is required"
            });
        }

        return sendResponse(res, 200, {
            message: "Access granted to restricted API",
            data: "Confidential practice data"
        });
    }

    // UNKNOWN ROUTE
    return sendResponse(res, 404, {
        error: "Not Found",
        message: "Requested endpoint does not exist"
    });
});

// Start server
server.listen(PORT, "127.0.0.1", () => {
    console.log(`Task 4 API security server running at http://127.0.0.1:${PORT}`);
});
