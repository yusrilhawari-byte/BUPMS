# Volume 02 — Formula Classification

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2

---

## Purpose

Every formula in EFS-1.0 belongs to one or more classification groups. Classification drives governance, validation priority, and traceability routing.

---

## Primary Classification Groups

| Group | Description | Formula Count |
| --- | --- | ---: |
| **Thermodynamics** | Energy balance, efficiency, enthalpy-based calculations | 12 |
| **Steam** | Steam production, quality, pressure, distribution | 14 |
| **Combustion** | Excess air, flue gas, burner, emissions | 18 |
| **Heat Transfer** | Stack, blowdown, radiation, economizer losses | 10 |
| **Fuel** | Gas measurement, consumption, totalizer, conversion | 22 |
| **Water Treatment** | CoC, blowdown, conductivity, softener, chemical dosing | 16 |
| **Mechanical** | Pump, valve, damper, feedwater pump indices | 6 |
| **Reliability** | Health scores, discipline composites | 6 |
| **Performance** | KPI indices, SFC, load, deviation analytics | 24 |
| **Energy** | EnPI, SEC, fuel/steam cost, daily KPI | 14 |
| **Economics** | Cost calculations, business impact inputs | 3 |
| **Virtual Instrument** | Averages, deltas, trends, coverage meta | 12 |
| **Prediction** | Trend slope, forecast inputs | 4 |
| **Optimization** | Blowdown optimization, load optimization indices | 2 |
| **Environmental** | NOx, CO deviation formulas | 2 |

*Formulas may appear in multiple groups. Counts are primary assignment.*

---

## Classification Matrix

| Formula ID Prefix | Primary Group | Secondary Group |
| --- | --- | --- |
| FMT-BLR-* | Thermodynamics | Performance |
| FMT-CMB-* | Combustion | Environmental |
| FMT-HTL-* | Heat Transfer | Thermodynamics |
| FMT-WTR-* | Water Treatment | Performance |
| FMT-ENR-* | Energy | Economics |
| FMT-GAS-* | Fuel | Energy |
| FMT-STM-* / FMT-DSC-STM-* | Steam | Performance |
| FMT-FWD-* / FMT-DSC-FWD-* | Feedwater | Heat Transfer |
| FMT-DSC-WTR-* | Water Treatment | Reliability |
| FMT-DSC-CMB-* | Combustion | Performance |
| FMT-UTL-* | Virtual Instrument | Prediction |
| FMT-PER-* / FMT-MTA-* | Performance | Virtual Instrument |
| FMT-HLT-* / FMT-DSC-SCR-* | Reliability | Performance |
| FMT-EVR-* | Virtual Instrument | Fuel / Thermodynamics |
| FMT-DOM-* | Per domain module | Planned |
| FMT-UCV-* | Virtual Instrument | Mechanical |
| FMT-CAP-* | Performance | Thermodynamics |
| FMT-REF-* | Metadata | All |

---

## Discipline Capability Taxonomy

Discipline capabilities (FMT-DSC-*) follow BUPMS engineering discipline model:

```
Combustion (8) ──┐
Steam (8) ───────┼──► Discipline Score ──► Boiler Health
Feedwater (8) ───┤
Water Treatment (10) ┘
```

Each capability formula produces a **Performance Index (0–100)** consumed by discipline scoring engines.

---

## Formula Category Mapping (Runtime)

Maps to `FormulaCategory` in `features/engineering-calculation/types/calculation.types.ts`:

| Runtime Category | EFS Group |
| --- | --- |
| `boiler` | Thermodynamics / Steam |
| `combustion` | Combustion |
| `heat-transfer` | Heat Transfer |
| `water` | Water Treatment |
| `energy` | Energy / Fuel / Economics |
| `utilities` | Virtual Instrument |

---

## Classification Rules

1. Every new formula must declare a primary group before registry entry.
2. Environmental formulas must cite emission standard or plant permit limit.
3. Virtual Instrument formulas must document source data type (measured / calculated / estimated).
4. Economics formulas must declare currency and cost basis period.
