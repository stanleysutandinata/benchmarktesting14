import express from "express";
import { query } from "./db.js";

const app = express();
app.use(express.json());

app.get("/api/tasks", async (req, res) => {
  const { org_id, cursor = 0 } = req.query;
  const r = await query(
    `SELECT id, title, status, assignee, due_at FROM tasks
     WHERE org_id = $1 AND id > $2 ORDER BY id LIMIT 50`,
    [org_id, cursor]
  );
  res.json(r.rows);
});

app.post("/api/tasks", async (req, res) => {
  const { org_id, title, assignee } = req.body;
  const r = await query(
    `INSERT INTO tasks (org_id, title, assignee, status) VALUES ($1,$2,$3,'open') RETURNING id`,
    [org_id, title, assignee]
  );
  res.status(201).json(r.rows[0]);
});

app.get("/api/activity", async (req, res) => {
  const { org_id, before } = req.query;
  const r = await query(
    `SELECT id, actor, action, created_at FROM activity_log
     WHERE org_id = $1 AND created_at < $2
     ORDER BY created_at DESC LIMIT 100`,
    [org_id, before ?? "infinity"]
  );
  res.json(r.rows);
});

app.get("/healthz", (_req, res) => res.json({ ok: true }));

app.listen(process.env.PORT ?? 3000);
