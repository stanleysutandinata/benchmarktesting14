import "dotenv/config";
import pg from "pg";

// Traffic already goes through the pooled endpoint (-pooler in the host).
// Pool is right-sized per instance; we are running 24 API instances.
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL, // pooled
  max: Number(process.env.PG_POOL_MAX ?? 20),
  idleTimeoutMillis: 10_000,
  connectionTimeoutMillis: 3_000,
});

pool.on("error", (err) => console.error("pg pool error", err));

export async function query(text, params) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const ms = Date.now() - start;
  if (ms > 500) console.warn(`slow query (${ms}ms): ${text.slice(0, 80)}`);
  return res;
}
