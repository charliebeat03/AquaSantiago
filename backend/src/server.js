require("dotenv").config();
const app = require("./app");
const db = require("./db");
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error("JWT_SECRET debe tener al menos 32 caracteres.");
const port = Number(process.env.PORT || 3000);
const server = app.listen(port, () => console.log("AquaSantiago API escuchando en puerto " + port));
async function shutdown() {
  server.close(async () => { await db.close(); process.exit(0); });
  setTimeout(() => process.exit(1), 10000).unref();
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
