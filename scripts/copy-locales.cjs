const fs = require("fs");
const path = require("path");

const source = path.resolve(__dirname, "..", "src", "locales");
const destination = path.resolve(__dirname, "..", "dist", "locales");

if (!fs.existsSync(source)) {
  console.log("No src/locales directory found; locale copy skipped.");
  process.exit(0);
}

fs.cpSync(source, destination, { recursive: true, force: true });
console.log("Copied locales to dist/locales.");
