# Volume 01 — Engineering Formula Registry

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2

---

## Purpose

Volume 01 is the authoritative master registry of every engineering formula governed by BUPMS. Each formula receives a permanent Formula ID and lifecycle record.

---

## Registry Summary

| Metric | Value |
| --- | --- |
| Total Formulas Registered | **138** |
| Production Status | 112 |
| Verified Status | 4 |
| Draft Status | 22 |
| Registry Version | 1.0.0 |
| Last Approved | 2026-07-21 |

---

## Registry Fields

| Field | Definition |
| --- | --- |
| **Formula ID** | Permanent identifier `FMT-{DISC}-{NNN}` |
| **Formula Name** | Human-readable engineering name |
| **Description** | Engineering purpose in one sentence |
| **Discipline** | Primary engineering classification |
| **Owner** | Responsible engineering function |
| **Version** | Semantic version of formula definition |
| **Registry Status** | Approved / Verified / Draft |
| **Created** | Date formula first registered |
| **Reviewed** | Date of last engineering review |
| **Approved** | Date of governance approval |
| **Reference Standard** | Primary engineering source |
| **Confidence** | High / Medium / Low |
| **Accuracy** | Expected engineering accuracy band |
| **Lifecycle Status** | Draft / Verified / Approved / Production / Deprecated / Archived |

---

## Registry by Implementation Layer

| Layer | Count | Primary Path |
| --- | ---: | --- |
| Engineering Calculation Registry | 28 | `features/engineering-calculation/` |
| Gas Measurement Engines | 10 | `features/engineering-gas-measurement/engines/` |
| Engineering Capabilities | 4 | `features/engineering-capabilities/` |
| Discipline Capabilities | 34 | `features/engineering-disciplines/` |
| Discipline Meta & Scoring | 9 | `features/engineering-disciplines/*/scoring.ts` |
| Health & Performance Analytics | 8 | `features/engineering-performance/`, `engineering-health/` |
| EVR Derived Variables | 10 | `features/engineering-variable-registry/` |
| Metadata References | 5 | `domain/metadata/formula-reference.ts` |
| Domain Layer (planned) | 26 | `domain/**/calculations.ts` |
| Unit Conversions | 4 | `features/engineering-calculation/shared/` |

---

## Canonical Runtime Registry

The 28 formulas in `formula-registry.ts` are the **primary executable registry**. All other registered formulas either:

1. Wrap these formulas (capabilities, EVR bindings)
2. Extend them (discipline indices)
3. Are planned domain migrations (domain stubs)

---

## Machine-Readable Export

Full registry: [Formula-Registry.csv](./Formula-Registry.csv)

Governance records: [Formula-Governance.csv](./Formula-Governance.csv)

---

## Sample Registry Entries

| Formula ID | Name | Discipline | Standard | Lifecycle |
| --- | --- | --- | --- | --- |
| FMT-BLR-001 | Boiler Efficiency (Direct Method) | Thermodynamics | ASME PTC 4 | Production |
| FMT-GAS-001 | Gas Usage (Totalizer Delta) | Fuel | AGA8-G2 | Production |
| FMT-WTR-001 | Cycles of Concentration | Water Treatment | ASME PTC 4 | Production |
| FMT-ENR-008 | EnPI | Energy | ISO 50006 | Production |
| FMT-DOM-BLR-001 | Domain Boiler Efficiency | Thermodynamics | ASME PTC 4 | Draft |

---

## Rules

1. No formula may execute in BUPMS without a registry entry.
2. Formula ID is immutable once assigned.
3. Version increments on any equation, input, or reference change.
4. Draft formulas may not drive production alarms or executive KPIs.
