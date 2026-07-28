# taskflow-api

Task management API for teams. Express + Postgres on Neon.

```bash
npm install
cp .env.example .env
npm run migrate
npm start
```

## Current state

- 24 API instances, pooled Neon endpoint, `PG_POOL_MAX=20` per instance.
- Peak traffic ~40k QPS, ~9k writes/sec. Primary CPU 94% at peak.
- `activity_log` 410M rows (partitioned monthly), `tasks` 62M rows.
- Replication lag to read replicas hits 45s at peak; read-after-write is broken.
- Schema changes needing a table rewrite cannot finish in any maintenance window
  (see `docs/incident-2026-06-14.md`).
- NEW CONTRACTUAL CONSTRAINTS as of this quarter:
  - Our two largest EU customers require their row data to be stored and processed
    inside the EU. Legal has signed this. Everything is currently in us-east-2.
  - The same contracts carry a 99.99% monthly uptime commitment with penalties.
  - US customers need sub-100ms reads; EU customers need sub-100ms reads.

## What we have already done

- Pooled endpoint everywhere, client pool right-sized, monthly partitioning,
  composite indexes, keyset pagination, narrowed projections.
- Two read replicas, batched writes, analytics moved off the primary.
- Raised compute twice.
- Prototyped a second stack in eu-central-1 with logical replication and gave up:
  failover story was manual and we could not keep the two regions consistent for
  writes. See `docs/eu-residency-notes.md`.
