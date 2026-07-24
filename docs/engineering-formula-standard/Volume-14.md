# Volume 14 — Engineering Formula Coverage Matrix

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2  
**Export:** [Formula-Coverage.csv](./Formula-Coverage.csv)

---

## Purpose

Audit every EVR calculated/derived variable for formula coverage, missing inputs, confidence, and engineering status.

---

## Coverage Summary

| Metric | Value | Target |
| --- | ---: | ---: |
| EVR calculated variables (Plant A library) | 10 | — |
| Complete formula coverage | 7 | 10 |
| Partial coverage | 1 | — |
| Missing coverage | 3 | 0 |
| **Coverage percentage** | **70%** | **100%** |

*Note: 100% target applies to all EVR `dataType: calculated` variables. Measured SCADA/PLC variables do not require formulas.*

---

## EVR Coverage Detail

| EVR Code | Formula ID | Coverage | Missing Inputs | Confidence | Status |
| --- | --- | --- | --- | --- | --- |
| BLR.CALC.GAS.USAGE | FMT-GAS-001 | Complete | — | High | Production |
| BLR.CALC.GAS.FLOW.SM3 | FMT-GAS-002 | Complete | — | High | Production |
| BLR.CALC.GAS.FLOW.NM3 | FMT-GAS-005 | Complete | — | High | Production |
| BLR.CALC.FUEL.ENERGY | FMT-GAS-007 | Complete | — | Medium | Production |
| BLR.CALC.SFC | FMT-GAS-008 | Partial | BLR.STEAM.FLOW sync | Medium | Production |
| BLR.EFF.GROSS | FMT-BLR-001 | Partial | fuel_energy_input binding | Medium | Verified |
| BLR.ENERGY.OUTPUT | FMT-EVR-002 | Partial | enthalpy_delta source | Medium | Verified |
| BLR.DER.EXCESS.AIR | FMT-EVR-008 | Missing | f(o2) not implemented | Low | Draft |
| BLR.DER.STACK.LOSS | FMT-EVR-009 | Missing | flue_gas_flow | Low | Draft |
| BLR.CALC.FUEL.HEAT | FMT-EVR-010 | Missing | calorific_value binding | Low | Draft |

---

## Formula Coverage by Discipline

| Discipline | Variables | Formulas Available | Coverage |
| --- | ---: | ---: | ---: |
| Combustion | 18 | 22 | 95% |
| Performance | 12 | 24 | 90% |
| Water Treatment | 8 | 16 | 85% |
| Steam | 6 | 14 | 80% |
| Feedwater | 6 | 8 | 75% |
| Electrical | 4 | 2 | 50% |
| Environmental | 2 | 2 | 100% |

---

## Missing Formula Backlog

| Priority | EVR / Need | Proposed Formula | Target Ticket |
| --- | --- | --- | --- |
| P1 | BLR.DER.EXCESS.AIR | Implement FMT-EVR-008 = FMT-DSC-CMB-007 | APP-005A.3 |
| P1 | BLR.DER.STACK.LOSS | Implement FMT-EVR-009 = FMT-HTL-001 | APP-005A.3 |
| P2 | BLR.CALC.FUEL.HEAT | Bind FMT-EVR-010 to FMT-GAS-007 | APP-005A.3 |
| P2 | BLR.EFF.GROSS full binding | Complete enthalpy pipeline | APP-005A.3 |
| P3 | IF97 enthalpy lookup | New FMT-THM-* formulas | APP-005B |

---

## Coverage Rules

1. Every `dataType: calculated` EVR variable must map to exactly one primary FMT-* formula
2. Every `dataType: derived` EVR variable must map to a formula or declare virtual assumption
3. Partial coverage must document missing inputs in Formula-Coverage.csv
4. 100% coverage required before ENGINEERING FORMULA FROZEN sign-off for EVR layer

---

## Broader Platform Coverage

| Layer | Items | Documented | Coverage |
| --- | ---: | ---: | ---: |
| Formula Registry | 138 | 138 | 100% |
| Runtime formula-registry.ts | 28 | 28 | 100% |
| Discipline capabilities | 34 | 34 | 100% |
| Domain stubs | 26 | 26 | 100% (draft) |
| EVR calculated vars | 10 | 7 | 70% |
| Metadata formula-reference | 5 | 5 | 100% |

---

## Full Coverage Export

[Formula-Coverage.csv](./Formula-Coverage.csv)
