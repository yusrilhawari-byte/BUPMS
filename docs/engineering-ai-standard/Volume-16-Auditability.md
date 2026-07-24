# Volume 16 — Auditability

**Standard:** EAS-1.0 · **Ticket:** APP-005A.5

---

## Auditability Requirement

**Every reasoning step must be reproducible.** Given the same observation snapshot and registry version, the EIP pipeline must produce identical conclusions.

---

## Execution Journal

Source: `features/engineering-execution/orchestrator/execution-orchestrator.ts`

Each pipeline execution produces a sealed journal containing:

| Field | Content |
| --- | --- |
| executionId | Unique execution identifier |
| pipelineVersion | bupms-eip-v1 |
| snapshotId | Engineering snapshot reference |
| stageResults[] | Per-stage output with confidence |
| timestamp | ISO 8601 execution time |
| status | completed / completed-with-warning / failed |

Immutable statuses: completed, completed-with-warning, failed, cancelled (`IMMUTABLE_JOURNAL_STATUSES`).

---

## Per-Stage Audit Record

Each of 21 EIP stages records:

```
Stage ID → Adapter invoked → Input snapshot fields → Output objects → Confidence score → Duration
```

Example audit trail for one execution:

```
calculation    → FMT-BLR-001, FMT-GAS-001 executed → confidence 85
performance    → KPI statuses evaluated → confidence 82
rule           → BLR-EFF-LOW, HT-STACK-HIGH fired → confidence 80
finding        → FND-BOILER-FOUL triggered (2 rules) → confidence 85
recommendation → REC-TUBE-CLEAN selected → confidence 80
knowledge      → KB-BLR-001 attached → confidence 85
prediction     → PRD-BLR-FOUL evaluated → confidence 75
decision       → DEC-OUTAGE-PLAN ranked → confidence 60
...
enterprise     → Fuel cost impact calculated → confidence 78
```

---

## Reproducibility Test

To verify reproducibility:

1. Capture engineering snapshot ID and timestamp
2. Re-run EIP pipeline with same snapshot
3. Compare stageResults[] — all stage outputs must match
4. Compare finding codes, recommendation codes, decision codes
5. Compare confidence scores (±1% tolerance for floating point)

Smoke test: `scripts/smoke-reasoning-graph.mjs`

---

## Audit Consumers

| Consumer | Audit Use |
| --- | --- |
| Engineering approval | Verify conclusion before sign-off |
| System validation | Registry catalog vs runtime alignment |
| Shift report | Supervisor review of automated findings |
| Executive review | Business impact derivation verification |
| External audit | ISO 50001 / ASME compliance evidence |

---

## Data Retention

| Record | Retention | Storage |
| --- | --- | --- |
| Execution journal | Permanent (immutable) | EXECUTION_STORAGE_KEY |
| Observation history | Per plant policy | engineering-observation |
| Snapshot | Linked to execution | engineering-snapshot |
| Feedback / lessons | Permanent | engineering-feedback |

No reasoning step may be deleted after journal sealing.
