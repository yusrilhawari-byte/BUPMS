# BUPMS Engineering Formula & Calculation Standard

**Standard ID:** EFS-1.0  
**Ticket:** APP-005A.2  
**Status:** ENGINEERING FORMULA FROZEN — Ready for APP-005A.3  
**Effective Date:** 2026-07-21  
**Build Baseline:** BUPMS-2026-RC1  

---

## Purpose

This directory is the **only authoritative engineering calculation reference** for every engineering engine inside BUPMS. No engineering formula shall exist outside this standard.

Every formula is:

- Documented
- Versioned
- Traceable
- Explainable
- Validated
- Governed

---

## Document Structure

| Volume | Title | File |
| --- | --- | --- |
| 01 | Engineering Formula Registry | [Volume-01.md](./Volume-01.md) |
| 02 | Formula Classification | [Volume-02.md](./Volume-02.md) |
| 03 | Engineering Formula Library | [Volume-03.md](./Volume-03.md) |
| 04 | Engineering Formula Reference | [Volume-04.md](./Volume-04.md) |
| 05 | Formula Input Matrix | [Volume-05.md](./Volume-05.md) |
| 06 | Formula Output Matrix | [Volume-06.md](./Volume-06.md) |
| 07 | Formula Dependency Graph | [Volume-07.md](./Volume-07.md) |
| 08 | Engineering Accuracy Model | [Volume-08.md](./Volume-08.md) |
| 09 | Engineering Confidence Model | [Volume-09.md](./Volume-09.md) |
| 10 | Formula Validation Standard | [Volume-10.md](./Volume-10.md) |
| 11 | Formula Governance | [Volume-11.md](./Volume-11.md) |
| 12 | Engineering Traceability | [Volume-12.md](./Volume-12.md) |
| 13 | Engineering Assumption Library | [Volume-13.md](./Volume-13.md) |
| 14 | Engineering Formula Coverage Matrix | [Volume-14.md](./Volume-14.md) |
| 15 | Engineering Formula Freeze | [Volume-15.md](./Volume-15.md) |

---

## Machine-Readable Registries

| File | Purpose |
| --- | --- |
| [Formula-Registry.csv](./Formula-Registry.csv) | Master formula registry (138 formulas) |
| [Formula-Library.csv](./Formula-Library.csv) | Full library with equations and limitations |
| [Formula-Input-Matrix.csv](./Formula-Input-Matrix.csv) | Required/optional/estimated/unavailable inputs |
| [Formula-Output-Matrix.csv](./Formula-Output-Matrix.csv) | Consumer module mapping |
| [Formula-Dependency-Matrix.csv](./Formula-Dependency-Matrix.csv) | Upstream/downstream formula dependencies |
| [Formula-Coverage.csv](./Formula-Coverage.csv) | EVR variable → formula coverage audit |
| [Formula-Governance.csv](./Formula-Governance.csv) | Lifecycle, ownership, approval status |

---

## Formula ID Convention

```
FMT-{DISC}-{NNN}
```

| Discipline Code | Domain |
| --- | --- |
| BLR | Boiler |
| CMB | Combustion |
| HTL | Heat Transfer |
| WTR | Water Treatment |
| ENR | Energy / Economics |
| GAS | Gas Measurement |
| STM | Steam |
| FWD | Feedwater |
| UTL | Utilities / Statistics |
| CAP | Engineering Capabilities |
| DSC | Discipline Capabilities |
| EVR | EVR Derived Variables |
| DOM | Domain Layer (planned) |
| PER | Performance Analytics |
| HLT | Health Scoring |
| MTA | Meta-Analytics |
| REF | Metadata Reference |
| UCV | Unit Conversion |

---

## Relationship to Other Baselines

| Baseline | Relationship |
| --- | --- |
| APP-005A.1 Engineering Design Baseline | Platform architecture and layer model |
| APP-005A.1B Plant Engineering Standard | Plant A measurement bases and EVR bindings |
| `features/engineering-calculation/registry/formula-registry.ts` | Runtime registry — must conform to EFS-1.0 |
| `domain/metadata/formula-reference.ts` | Metadata catalog — subset of EFS-1.0 |

---

## Approval

| Role | Name | Date | Status |
| --- | --- | --- | --- |
| Principal Boiler Engineering Architect | BUPMS Engineering Program | 2026-07-21 | Approved |
| Lead Software Architect | BUPMS Engineering Program | 2026-07-21 | Approved |
