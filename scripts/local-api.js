/* eslint-disable @typescript-eslint/no-require-imports */
// Local testing only. Runs ../bmrgd-server against a throwaway in-memory MongoDB.
// No email is sent: each message is printed here instead.
//
// Test accounts, all with the password below:
//   admin@example.org, author@example.org, reviewer@example.org,
//   reviewer2@example.org, both@example.org (author and reviewer)
const fs = require("fs");
const path = require("path");

const PASSWORD = "test-password-1";
const server = path.resolve(__dirname, "../../bmrgd-server");
const need = (name) => require(require.resolve(name, { paths: [server] }));

// The server reads .env and writes uploads and logs relative to its own folder.
process.chdir(server);
need("ts-node").register({ project: path.join(server, "tsconfig.json"), transpileOnly: true });

// Use a mongod already on this machine, so starting the test API never downloads one.
// It runs as its own instance with a temporary data folder.
const installed = "C:/Program Files/MongoDB/Server/8.2/bin/mongod.exe";
if (fs.existsSync(installed)) process.env.MONGOMS_SYSTEM_BINARY ??= installed;

async function main() {
  const mongo = await need("mongodb-memory-server").MongoMemoryServer.create();
  // Set every value here, so nothing from a server .env can point at real services.
  Object.assign(process.env, {
    NODE_ENV: "development",
    MONGODB_URI: mongo.getUri("bmrgd-local"),
    FRONTEND_URL: "http://localhost:3000",
    ALLOWED_ORIGINS: "",
    COOKIE_DOMAIN: "",
    API_URL: "http://localhost:5000",
    LOG_LEVEL: "warn",
    JWT_ACCESS_SECRET: "local-access",
    JWT_REFRESH_SECRET: "local-refresh",
    SMTP_HOST: "127.0.0.1",
    SMTP_PORT: "1",
    SMTP_USER: "test",
    SMTP_PASS: "test",
    EMAIL_FROM: "journal@example.org",
    SUPPORT_EMAIL: "support@example.org",
    ADMIN_NAME: "Test Admin",
    ADMIN_EMAIL: "admin@example.org",
    ADMIN_PASSWORD: PASSWORD,
    PAYMENT_DETAILS_NGN: "",
    PAYMENT_DETAILS_USD: "",
    CROSSREF_USERNAME: "",
    CROSSREF_PASSWORD: "",
    CROSSREF_DOI_PREFIX: "",
    INTERNET_ARCHIVE_ACCESS_KEY: "",
    INTERNET_ARCHIVE_SECRET_KEY: "",
  });

  const src = (file) => require(path.join(server, "src", file));
  await need("mongoose").connect(process.env.MONGODB_URI);
  const app = src("app").default;
  src("services/email.service").default.transporter.sendMail = async (m) => {
    const links = String(m.html).match(/http:\/\/localhost:3000[^"'<\s]*/g) ?? [];
    console.log(`MAIL to ${m.to}: ${m.subject} ${[...new Set(links)].join(" ")}`);
  };

  const User = src("model/user.model").default;
  const seed = (name, email, roles) =>
    User.create({
      name, email, password: PASSWORD, role: roles[0], roles, isActive: true, faculty: "Pharmacy", invitationStatus: "added",
    });
  await seed("Test Admin", "admin@example.org", ["admin"]);
  await seed("Test Author", "author@example.org", ["author"]);
  await seed("Test Reviewer", "reviewer@example.org", ["reviewer"]);
  await seed("Test Both", "both@example.org", ["author", "reviewer"]);
  await seed("Second Reviewer", "reviewer2@example.org", ["reviewer"]);

  app.listen(5000, () => console.log("Test API on http://localhost:5000/api/v1"));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
