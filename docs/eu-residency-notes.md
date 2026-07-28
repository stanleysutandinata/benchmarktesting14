# EU data residency — where we got stuck

Requirement
- EU customer rows stored and processed in the EU. US customers stay in the US.
- Same application, one codebase, one auth system.
- 99.99% monthly uptime with contractual penalties.
- Sub-100ms reads on both sides of the Atlantic.

What we tried
- Second Neon project in eu-central-1, logical replication from us-east-2.
- Worked for reads. Broke for writes: no story for routing a write to the right
  region, and no automatic failover. Reconciliation after a partition was manual.
- Considered running two entirely separate deployments. Rejected: duplicate ops,
  and cross-region reporting queries become impossible.

Open question
- We need a data layer where residency is a property of the data, not of a
  separate deployment we hand-maintain.
