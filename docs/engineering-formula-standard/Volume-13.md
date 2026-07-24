# Volume 13 — Engineering Assumption Library

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2

---

## Purpose

Document every engineering assumption used by BUPMS formulas with basis, impact, confidence, and validation method.

---

## Assumption Register

| ID | Assumption | Reason | Engineering Basis | Impact | Confidence | Validation |
| --- | --- | --- | --- | --- | --- | --- |
| ASM-001 | Gas usage calculated from totalizer delta | Plant A uses cumulative base totalizer not instantaneous flow | Dresser G650 + miniELCOR AGA8-G2 configuration | High — all fuel KPIs | High | APP-004I validation suite |
| ASM-002 | Base volume at 101.325 kPa / 15.56°C | miniELCOR default base conditions | AGA8-G2 / Plant A gas config | Medium — volume conversions | High | Meter calibration certificate |
| ASM-003 | HHV = 38,500 kJ/Sm³ | Plant gas quality typical value | ISO 6976 / plant gas analysis | Medium — fuel energy | Medium | Quarterly lab gas analysis |
| ASM-004 | Steady-state boiler operation | Efficiency formulas assume stable load | ASME PTC 4 test conditions | Medium — ±2% during transients | Medium | Load profile review |
| ASM-005 | Saturated steam unless superheat corrected | Default enthalpy lookup method | IF97 / steam tables | Low–Medium | Medium | Steam temperature check |
| ASM-006 | Design enthalpy fallback when IF97 unavailable | Ensures formula executes with partial data | ASME steam table approximation | Medium — ±3% | Low | Flag as estimated |
| ASM-007 | Draft pressure estimated (virtual) | No draft transmitter on Plant A | Engineering estimate from fan amp | Low | Low | Manual inspection |
| ASM-008 | Pump vibration manual inspection | No continuous vibration monitoring | Operator patrol checklist | Low | Medium | Monthly mechanical inspection |
| ASM-009 | Economizer ΔT virtual when outlet temp missing | Infer from flue gas delta | Heat balance estimate | Medium | Low | Compare with DCS when available |
| ASM-010 | Softener regeneration included in water mainline balance | Regeneration flow not separately metered | Plant water balance standard | Low | Medium | Water balance audit |
| ASM-011 | O₂ stoichiometric reference for natural gas | Default fuel type for excess air | ASME PTC 30 natural gas table | Medium | High | Fuel gas spec confirmation |
| ASM-012 | 2-hour operator patrol interval for gas totalizer | Collection strategy preset | APP-002B / Plant SOP OPS-002 | High — SFC accuracy | High | Patrol schedule audit |
| ASM-013 | Conductivity ratio equals CoC | Standard proxy for dissolved solids | ASME water treatment practice | Medium | Medium | Lab TDS comparison |
| ASM-014 | Radiation loss as fixed percentage when not measured | Simplified ASME PTC 4 approach | ASME PTC 4 typical 0.5–2% | Low | Low | Annual efficiency test |
| ASM-015 | Discipline index weights fixed in scoring.ts | BUPMS discipline model v1.0 | Engineering judgment / golden template | Medium | Medium | Sensitivity review |
| ASM-016 | Previous totalizer from last observation | Logsheet session continuity | Production logsheet store | High — gas delta | High | Session bridge validation |
| ASM-017 | Sm³/h not Nm³/h on SCADA instantaneous tags | Legacy tag mislabel corrected in EVR | APP-004I measurement philosophy | High — prevents wrong KPI | High | Tag audit complete |
| ASM-018 | Boiler OEM Kenuo WNS for EVR limits | Variable library basis | EVR library metadata | Medium | Medium | Reconcile with master-data (APP-005A.1B) |
| ASM-019 | Fleet intelligence uses demo plant scores | RC1 demo data phase | BUPMS-024A scaffold | Low | Low | Production data integration |
| ASM-020 | Domain layer stubs not used in production | Architecture migration plan | BUPMS-004B-R3 freeze | None (stubs inactive) | High | Code path audit |

---

## Assumption Change Process

1. Register new assumption in this library before use in formula
2. Link assumption ID to formula in Formula-Library.csv
3. Review impact on confidence model (Volume 09)
4. Validate per validation method column
5. Deprecate assumption when measurement becomes available

---

## High-Impact Assumptions Requiring SAT Validation

| ID | Formula Dependencies |
| --- | --- |
| ASM-001 | FMT-GAS-001 through FMT-GAS-010 |
| ASM-003 | FMT-GAS-007, FMT-BLR-001 |
| ASM-012 | FMT-GAS-002, FMT-GAS-008 |
| ASM-016 | FMT-GAS-001, logsheet bridge |

---

## Virtual Instrument Assumptions

Virtual instruments (FMT-EVR-008, FMT-EVR-009) rely on:

- ASM-007 (draft pressure estimated)
- ASM-009 (economizer ΔT virtual)
- ASM-014 (radiation loss estimate)

These formulas remain **Draft** until direct measurements available or validated proxies approved.
