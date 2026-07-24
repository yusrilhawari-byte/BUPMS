# Volume 02 — Knowledge Classification

**Standard:** EKS-1.0 · **Ticket:** APP-005A.3

---

## Primary Categories (Ticket Minimum)

| Category | Count | Examples |
| --- | ---: | --- |
| Steam | 42 | KB-STM-*, KN-VAR-BLR-STEAM-* |
| Combustion | 68 | KB-CMB-*, BLR.O2, excess air chains |
| Fuel | 55 | KB-PA-GAS-*, GAS.METER.TOTALIZER.VB |
| Water Treatment | 48 | KB-WTR-*, SFT.*, CoC chains |
| Feedwater | 35 | BLR.FW.*, FWP.*, condensate chains |
| Condensate | 18 | KB-STM-003, condensate return |
| Economizer | 22 | KB-HT-002, ECON.* variables |
| Burner | 15 | KB-OEM-001, Riello FGR |
| Boiler | 45 | KB-BLR-*, BLR.* variables |
| Pressure Parts | 8 | Tube scaling, overheating FM |
| Safety | 12 | KB-SAF-*, NFPA 85 |
| Energy | 38 | KB-ISO-001, EnPI, cost |
| Environment | 6 | NOx, CO deviation |
| Reliability | 95 | FND-*, FM-*, RC-* |
| Maintenance | 28 | KB-MAINT-*, PM |
| Instrumentation | 59 | KN-VAR-* (EVR) |
| Operator | 35 | KB-OPS-*, patrol, SOP |
| Inspection | 18 | KN-ROUTE-*, patrol philosophy |
| Laboratory | 8 | SFT.HARDNESS, conductivity |
| Optimization | 45 | REC-*, decision trees |
| Business | 25 | Business impact chains |
| Executive | 20 | KN-PE-*, executive KPI graph |
| Virtual Instrument | 25 | KN-PA-VIR-*, KN-ASM-* |
| Prediction | 15 | PRD-* |

---

## Classification Rules

1. Every knowledge object has exactly one primary category.
2. Safety-critical knowledge requires NFPA/ASME CSD-1 reference.
3. Plant A specific knowledge uses `KN-KB-PA-*` or `KN-PE-*` prefix.
4. Virtual instrument knowledge must declare estimation method.

---

## Discipline Mapping

Maps to `engineering-disciplines` module:

| Discipline | Capabilities | Knowledge Count |
| --- | ---: | ---: |
| Combustion | 8 | 68 |
| Steam | 8 | 42 |
| Feedwater | 8 | 35 |
| Water Treatment | 10 | 48 |
