// Usage: npm run admin-hash -- "your new passcode"
// Prints the SHA-256 to paste into ADMIN_PASSCODE_SHA256 in app.js (never commit the passcode itself).
const crypto = require("node:crypto");
const pass = process.argv[2];
if (!pass || pass.length < 8) { console.error('Provide a passcode of at least 8 characters: npm run admin-hash -- "your passcode"'); process.exit(1); }
console.log(crypto.createHash("sha256").update(pass).digest("hex"));
