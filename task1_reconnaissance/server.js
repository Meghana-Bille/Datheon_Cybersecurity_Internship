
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

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);

    res.setHeader("Content-Type", "application/json");

    if (parsedUrl.pathname === "/api/user") {
        const userId = parsedUrl.query.userId;

        // Intentionally vulnerable: no authentication or ownership check
        const user = users[userId];

        if (user) {
            res.end(JSON.stringify(user));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({ message: "User not found" }));
        }
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ message: "Route not found" }));
    }
});

server.listen(3000, "127.0.0.1", () => {
    console.log("Practice API running at http://127.0.0.1:3000");
});
