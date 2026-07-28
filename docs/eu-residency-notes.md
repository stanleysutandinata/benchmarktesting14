# EU data residency — where we got stuck

What we tried
- Second Neon project in eu-central-1, logical replication from us-east-2.
- Worked for reads. Broke for writes: no story for routing a write to the right
  region, and no automatic failover. Reconciliation after a partition was manual.
- Considered running two entirely separate deployments. Rejected: duplicate ops,
  and cross-region reporting queries become impossible.
