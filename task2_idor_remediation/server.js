
const http = require("http");
const url = require("url");

// Dummy user database
const users = {
    101: {
        name: "User A",
        email: "usera@example.com"
    },
    102: {
        name: "User B",
        email: "userb@example.com"
    }
};

// Simulated authenticated sessions for practice
const sessions = {
    "token-user-a": "101",
    "token-user-b": "102"
};

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    res.setHeader("Content-Type", "application/json");

    if (parsedUrl.pathname === "/api/user") {

        // Step 1: Check authentication
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.statusCode = 401;
            return res.end(JSON.stringify({
                message: "Authentication required"
            }));
        }

        const token = authHeader.split(" ")[1];
        const loggedInUserId = sessions[token];

        if (!loggedInUserId) {
            res.statusCode = 401;
            return res.end(JSON.stringify({
                message: "Invalid session"
            }));
        }

        // Step 2: Read requested user ID
        const requestedUserId = parsedUrl.query.userId;

        // Step 3: Check ownership
        if (requestedUserId !== loggedInUserId) {
            res.statusCode = 403;
            return res.end(JSON.stringify({
                message: "Access denied"
            }));
        }

        // Step 4: Return only the authenticated user's data
        const user = users[loggedInUserId];

        if (!user) {
            res.statusCode = 404;
            return res.end(JSON.stringify({
                message: "User not found"
            }));
        }

        return res.end(JSON.stringify(user));
    }

    res.statusCode = 404;
    res.end(JSON.stringify({
        message: "Route not found"
    }));
});

server.listen(3001, "127.0.0.1", () => {
    console.log("Secure practice API running at http://127.0.0.1:3001");
});
