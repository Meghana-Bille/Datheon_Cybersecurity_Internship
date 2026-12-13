
const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "openapi.yaml");

const content = fs.readFileSync(file, "utf8");

const requiredSections = [
    "openapi: 3.0.3",
    "info:",
    "paths:",
    "/health:",
    "/api/public/users:",
    "/api/restricted:",
    "securitySchemes:",
    "name: x-api-key"
];

let valid = true;

for (const section of requiredSections) {
    if (content.includes(section)) {
        console.log("PASS:", section);
    } else {
        console.log("FAIL:", section);
        valid = false;
    }
}

if (valid) {
    console.log("\nOpenAPI required-section checks passed!");
} else {
    console.log("\nOpenAPI required-section checks failed.");
    process.exitCode = 1;
}
