# Volume 07 — Failure Mode Library

**Standard:** EKS-1.0 · **Export:** [Failure-Mode.csv](./Failure-Mode.csv) — **50 modes**

---

## FMEA Schema

| Field | Description |
| --- | --- |
| Failure | Failure mode name |
| Effect | Operational/safety/economic effect |
| Detection | Rule, inspection, or monitoring method |
| Probability | Estimated occurrence % |
| Severity | Critical / Major / Moderate / Minor |
| Detectability | Detection capability % |
| Recommended Action | REC-* or maintenance action |

---

## Critical Failure Modes (Plant A)

| Failure | Effect | Detection | Action |
| --- | --- | --- | --- |
| Low Water | Safety trip, tube damage | BLR.WL.LEVEL, SAF-* rules | Emergency shutdown |
| Flame Failure | Safety shutdown | Burner controller | KB-SAF-001 |
| Gas Leak | Safety hazard | Inspection, GREG pressure | Emergency isolation |
| Tube Overheating | Tube failure | Metal temperature, steam quality | Load reduction |
| Carryover | Steam contamination | Steam quality test | Water treatment |
| Totalizer Rollover | False gas usage | Validation engine | Operator flag |
| Converter Fault | Incorrect Vb | miniELCOR alarm | Maintenance |

---

## Discipline Failure Modes (from READMEs)

Steam capabilities document 8 failure mode sections. Feedwater capabilities document 8. Examples:

- Steam trap failure → condensate loss
- Condensate line blockage → low return
- Economizer tube leak → efficiency loss
- Feed pump cavitation → instability

**Gap:** Combustion and water-treatment capability READMEs lack failure mode sections — documented as KN-PE-013, KN-PE-014.

---

## Failure Mode → Knowledge → Formula Links

| Failure | Knowledge | Formula |
| --- | --- | --- |
| Tube Scaling | KN-KB-BLR-001 | FMT-WTR-001 |
| Economizer Fouling | KN-KB-HT-002 | FMT-DSC-FWD-006 |
| Burner Hunting | KN-FM-001 | FMT-DSC-CMB-001 |
| Softener Failure | KN-FM-010 | FMT-DSC-WTR-009 |

Full export: [Failure-Mode.csv](./Failure-Mode.csv)
