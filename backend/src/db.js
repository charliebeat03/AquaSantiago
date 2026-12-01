const { Pool } = require("pg");
if (!process.env.DATABASE_URL) throw new Error("Falta DATABASE_URL. Configura backend/.env.");
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
  max: 10, idleTimeoutMillis: 30000, connectionTimeoutMillis: 5000
});
pool.on("error", (error) => console.error("PostgreSQL:", error.message));
module.exports = { query: (sql, params) => pool.query(sql, params), getClient: () => pool.connect(), close: () => pool.end() };
