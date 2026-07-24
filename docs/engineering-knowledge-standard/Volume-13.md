# Volume 13 — Plant Experience Knowledge Base

**Standard:** EKS-1.0 · **Export:** [Plant-Experience.csv](./Plant-Experience.csv)

---

## Purpose

Capture Plant A implementation knowledge as **permanent engineering knowledge**, not conversation or ticket notes.

---

## Implemented Plant A Experience (Validated)

| PE ID | Experience | Category |
| --- | --- | --- |
| PE-001 | Gas totalizer philosophy validated | Implemented |
| PE-002 | Water mainline includes softener regeneration | Implemented |
| PE-003 | Virtual draft pressure acceptable for RC1 | Implemented |
| PE-004 | 2-hour patrol matches operator shift | Implemented |
| PE-005 | Route ends at gas regulator for fuel accountability | Implemented |
| PE-006 | Kenuo WNS vs ThermoTech master-data mismatch | Gap Identified |
| PE-007 | Sm³/h corrected from legacy Nm³/h SCADA tags | Implemented |
| PE-008 | Previous totalizer must persist across sessions | Implemented |
| PE-009 | Engineering approval for observation overrides | Implemented |
| PE-010 | Shift report aggregates patrol completion | Implemented |
| PE-011 | FAT gas validation 8/8 cases passed | Implemented |
| PE-012 | SAT checklist pending site execution | Pending |

---

## Plant A Knowledge Articles (KN-KB-PA-*)

32 dedicated Plant A knowledge objects covering:

- Gas measurement philosophy (10 articles)
- Water treatment mainline (5 articles)
- Operator patrol and inspection (5 articles)
- Virtual instruments (5 articles)
- Boiler/burner specifics (4 articles)
- FAT/SAT/audit (3 articles)

---

## Operational Philosophy Documented

| Philosophy | Knowledge ID |
| --- | --- |
| Gas totalizer not instantaneous flow | KN-KB-PA-GAS-001 |
| 2-hour inspection 06–22 | KN-KB-PA-GAS-006, KN-KB-PA-OPS-002 |
| Patrol checkpoint sequence | KN-KB-PA-OPS-001, KN-ROUTE-* |
| Shift report engineering summary | KN-KB-PA-OPS-003 |
| Engineering approval workflow | KN-KB-PA-OPS-004 |

---

## Future Reusable Knowledge

Documented for multi-plant deployment:

- GasMeasurementConfig pattern (config-driven P/T/Z)
- Collection strategy preset pattern
- Route template pattern (`boiler-house-default`)
- Evidence chain architecture
- EVR library expansion pattern (BLR.* multi-boiler)

Full export: [Plant-Experience.csv](./Plant-Experience.csv)
