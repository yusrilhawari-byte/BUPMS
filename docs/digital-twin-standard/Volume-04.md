# Volume 04 — Engineering Signal Model

**Standard:** DTS-1.0 · **Export:** [Signal-Matrix.csv](./Signal-Matrix.csv) — **59 signals**

---

## Signal Source Hierarchy

```
PLC (field instruments)
  ↓
SCADA (DCS aggregation)
  ↓
Operator (manual patrol entry)
  ↓
Manual Inspection (visual/checklist)
  ↓
Laboratory (shift/water analysis)
  ↓
Calculated Variable (formula engine)
  ↓
Virtual Variable (estimated/model)
  ↓
Engineering Variable (EVR canonical)
```

**Rule:** Every EVR variable has exactly one primary source path.

---

## Signal Classification (Plant A)

| Source | Count | Examples |
| --- | ---: | --- |
| SCADA/PLC | ~35 | BLR.STEAM.PRESS, BLR.O2, SH.PRESS |
| Manual Operator | 3 | GAS.METER.TOTALIZER.VB, BLR.WQ.COND |
| Laboratory | 1 | SFT.HARDNESS |
| Calculated | 6 | BLR.CALC.GAS.*, BLR.EFF.GROSS |
| Virtual | 12 | VIR.DRAFT.PRESS, BLR.DER.* |

---

## Key Signal Definitions

### Gas Totalizer (Authoritative Fuel Signal)

| Field | Value |
| --- | --- |
| EVR Code | GAS.METER.TOTALIZER.VB |
| Source | Manual → Operator → Inspection |
| Collection | Every 2 hours, checkpoint 9 |
| Formula | FMT-GAS-001 (delta) |
| Twin Node | DT-GAS-002 |
| Philosophy | **Not instantaneous flow** |

### Main Water Meter (Virtual)

| Field | Value |
| --- | --- |
| Code | WATER.MAINLINE.FLOW |
| Source | Virtual → Estimated |
| Method | Makeup + softener regeneration balance |
| Knowledge | KN-PE-002, VI-011 |

---

## Multi-Boiler Variable Expansion

EVR expands `BLR.*` templates to three boilers:

- BLR-001.* (Boiler #1 — 15 TPH)
- BLR-002.* (Boiler #2 — 15 TPH)
- BLR-003.* (Boiler #3 — 10 TPH)

Full export: [Signal-Matrix.csv](./Signal-Matrix.csv)
