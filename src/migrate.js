import { pool } from "./db.js";

// activity_log is partitioned monthly. Partitions are created by a cron job.
await pool.query(`
CREATE TABLE IF NOT EXISTS tasks (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL,
  title TEXT NOT NULL,
  assignee TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  due_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS tasks_org_idx ON tasks (org_id, id);
CREATE INDEX IF NOT EXISTS tasks_org_status_idx ON tasks (org_id, status, due_at);
`);

console.log("migrations applied");
process.exit(0);
