# Volume 07 — Virtual Instrument Standard

**Standard:** DTS-1.0 · **Export:** [Virtual-Instruments.csv](./Virtual-Instruments.csv)

---

## Official Virtual Instruments (Plant A)

| VI ID | Code | Formula Basis | Confidence |
| --- | --- | --- | --- |
| VI-001 | VIR.DRAFT.PRESS | f(FD fan amp) | Low |
| VI-002 | VIR.ECON.DELTA.T | T_in − T_out inferred | Low |
| VI-003 | FWP.VIBRATION.INDEX | Operator 0–100 score | Medium |
| VI-004 | VIR.STACK.LOSS.PCT | f(stack temp, flow) | Medium |
| VI-005 | VIR.EXCESS.AIR | f(O2) | Medium |
| VI-006 | VIR.FURNACE.PRESS | Indirect from draft | Low |
| VI-007 | VIR.FOULING.INDEX | Efficiency + stack trend | Medium |
| VI-008 | VIR.BOILER.HEALTH | Discipline composite | Medium |
| VI-009 | VIR.FW.HEALTH | Feedwater discipline | Medium |
| VI-010 | VIR.WATER.RISK | CoC + hardness + cond | Medium |
| VI-011 | WATER.MAINLINE.FLOW | Water balance estimate | Low |
| VI-012 | VIR.FLASH.RECOVERY | Flash model | Low |

---

## Virtual Instrument Schema

Each virtual instrument documents:

- **Formula** — Engineering equation or estimation method
- **Confidence** — High / Medium / Low
- **Limitations** — Missing sensor, steady-state assumption, etc.
- **Validation** — FAT/SAT/patrol cross-check
- **Engineering Use** — Which engine/dashboard consumes it
- **Knowledge Link** — EKS KN-VIR-* or KN-PE-*

---

## EVR Virtual Bindings (Draft)

| EVR Code | VI | Formula | Status |
| --- | --- | --- | --- |
| BLR.DER.EXCESS.AIR | VI-005 | FMT-EVR-008 | Draft |
| BLR.DER.STACK.LOSS | VI-004 | FMT-EVR-009 | Draft |

Full export: [Virtual-Instruments.csv](./Virtual-Instruments.csv)
