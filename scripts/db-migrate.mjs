
import fs from "fs";
import pg from "pg";
const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) { console.error("Set DATABASE_URL_UNPOOLED or DATABASE_URL"); process.exit(1); }
const sql = fs.readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8");
const pool = new pg.Pool({ connectionString: url, ssl: process.env.DATABASE_SSL === "false" ? false : { rejectUnauthorized: false } });
await pool.query(sql);
await pool.end();
console.log("LUXOR9 database migration complete");
