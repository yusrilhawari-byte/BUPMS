# Volume 03 — Equipment Digital Twin

**Standard:** DTS-1.0 · **Export:** [Equipment-Registry.csv](./Equipment-Registry.csv)

---

## Boiler House Equipment Register

| Tag | Name | Capacity (Plant A Spec) | Twin Template |
| --- | --- | --- | --- |
| BLR-001 | Boiler #1 | **15 TPH** | DT-BOILER-001 |
| BLR-002 | Boiler #2 | **15 TPH** | DT-BOILER-002 |
| BLR-003 | Boiler #3 | **10 TPH** | DT-BOILER-003 |
| ECON-001 | Economizer #1 | 12 MW recovery | DT-EQUIP-001 |
| FWP-001 | Feedwater Pump #1 | 120 m³/h | DT-PUMP-001 |
| SFT-001 | Water Softener #1 | 100 m³/h | DT-WATER-001 |
| DA-001 | Deaerator #1 | 120 m³/h | DT-WATER-002 |
| SH-001 | Main Steam Header | 1.2 MPa target | DT-STEAM-001 |
| GR-001 | Gas Regulator #1 | Dresser G650 point | DT-GAS-001 |
| MUT-001 | Make-Up Water Tank | 500 m³ | DT-WATER-005 |
| CT-001 | Condensate Tank | 200 m³ | DT-WATER-004 |
| FT-001 | Flash Tank | 50 m³ | DT-WATER-004 |
| STK-001 | Stack (per boiler) | — | DT-BOILER-004 |
| BRN-* | Burners (×3) | Riello RLS-EV | DT-GAS-004 |

---

## Equipment Twin Schema

Every equipment entry includes:

| Field | Description |
| --- | --- |
| Purpose | Engineering function |
| Inputs | Material/energy/control inputs |
| Outputs | Products/waste streams |
| Dependencies | Upstream/downstream equipment |
| Operating Limits | Design and alarm limits |
| Health Indicators | KPIs and EVR variables |
| Virtual Variables | Estimated/virtual signals |
| Failure Modes | FMEA link (EKS KN-FM-*) |
| Twin Template | DT-* code from seed-twin |

---

## Exemplar — Gas Regulator (GR-001)

| Field | Value |
| --- | --- |
| Purpose | Regulate fuel gas; host gas totalizer patrol point |
| Inputs | Utility natural gas main |
| Outputs | Boiler fuel headers |
| Dependencies | All three boilers; Dresser G650 meter |
| Limits | 25 kPa outlet target; 10 kPa alarm low |
| Health | GREG.OUT.PRESS, GAS.METER.TOTALIZER.VB |
| Virtual | BLR.CALC.* chain on submit |
| Failure | Gas leak, regulator fault, totalizer rollover |
| Twin | DT-GAS-001, DT-GAS-002 |

---

## Reconciliation Note (DTS-REC-001)

Master-data seed lists all boilers at **50 TPH** (ThermoTech TT-B500). Plant A engineering specification per ticket and EVR library (Kenuo WNS) is **2×15 + 1×10 TPH**. DTS-1.0 uses engineering specification as authoritative; runtime seed alignment deferred to APP-005A.5.

Full export: [Equipment-Registry.csv](./Equipment-Registry.csv)
