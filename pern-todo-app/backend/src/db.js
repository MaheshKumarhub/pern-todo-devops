import pg from "pg";
import dotenv from "dotenv";
import fs from "node:fs";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: {
  ca: fs.readFileSync(new URL("../certs/global-bundle.pem", import.meta.url), "utf8"),
  rejectUnauthorized: true
}
});

export default pool;
