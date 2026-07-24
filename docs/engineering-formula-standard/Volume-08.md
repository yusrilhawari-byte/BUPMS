# Volume 08 — Engineering Accuracy Model

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2

---

## Purpose

Every formula declares expected accuracy, error bands, sensitivity, assumptions, and measurement dependencies.

---

## Accuracy Classification

| Band | Definition | Example Formulas |
| --- | --- | --- |
| **Exact** | Deterministic mathematical operation | FMT-UTL-004 Delta, FMT-UCV-* |
| **±0.5%** | High-precision instrumentation chain | FMT-GAS-001 Totalizer delta |
| **±1–2%** | Primary engineering KPIs | FMT-BLR-001, FMT-GAS-004 |
| **±3–5%** | Secondary KPIs with estimated inputs | FMT-ENR-008 EnPI, FMT-GAS-008 SFC |
| **±5–8%** | Discipline index composites | FMT-DSC-* |
| **±10%** | Radiation loss, virtual estimates | FMT-HTL-003, FMT-EVR-009 |
| **TBD** | Domain stubs not yet validated | FMT-DOM-* |

---

## Formula Accuracy Register (Tier 1)

| Formula ID | Expected Accuracy | Expected Error | Primary Sensitivity |
| --- | --- | --- | --- |
| FMT-BLR-001 | ±2% | ±1.5% typical | Enthalpy values, fuel HHV |
| FMT-GAS-001 | ±0.5% | ±0.3% typical | Totalizer resolution, rollover handling |
| FMT-GAS-004 | ±1% | ±0.8% typical | Line P/T measurement |
| FMT-WTR-001 | ±5% | ±3% typical | Conductivity meter calibration |
| FMT-CMB-001 | ±5% | ±4% typical | Air flow measurement |
| FMT-DSC-CMB-007 | ±3% | ±2% typical | O₂ analyzer calibration |
| FMT-HTL-001 | ±5% | ±4% typical | Stack temperature ±1°C |
| FMT-HTL-003 | ±10% | ±8% typical | Surface area estimate |
| FMT-ENR-008 | ±5% | ±5% typical | Baseline period selection |

---

## Sensitivity Analysis — FMT-BLR-001

| Input | ±Change | Efficiency Impact |
| --- | --- | --- |
| Steam enthalpy | ±1% | ±0.8% |
| Feedwater enthalpy | ±1% | ±0.3% |
| Fuel HHV | ±1% | ±1.0% |
| Steam flow | ±1% | ±1.0% |
| Fuel flow | ±1% | ±1.0% |

---

## Engineering Assumptions (Cross-Reference Volume 13)

| Assumption | Impact on Accuracy |
| --- | --- |
| Steady-state operation | ±2% during transients |
| Saturated steam unless superheat corrected | ±0.5% if superheated |
| Fixed HHV from config | ±1% if gas composition varies |
| Design enthalpy fallback | ±3% without IF97 |

---

## Calibration Dependencies

| Formula | Calibration Dependency |
| --- | --- |
| FMT-GAS-001 | Dresser G650 meter calibration; miniELCOR AGA8-G2 verification |
| FMT-DSC-CMB-007 | O₂ analyzer span check (monthly) |
| FMT-WTR-001 | Conductivity cell calibration (quarterly) |
| FMT-BLR-001 | Steam flow meter, fuel totalizer |

---

## Measurement Dependencies

| Formula | Critical Measurements |
| --- | --- |
| FMT-BLR-001 | Steam flow, fuel energy, enthalpy |
| FMT-GAS-008 | Totalizer, steam production |
| FMT-HTL-001 | Stack temperature, flue gas flow |
| FMT-WTR-001 | Boiler and feedwater conductivity |

---

## Limitations Register

All formulas in [Formula-Library.csv](./Formula-Library.csv) include an Engineering_Limitations column. Common limitations:

- Single-boiler evaluation (no fleet normalization in base formula)
- Steady-state assumption
- Load variation not normalized in base SFC
- Gas density compensation required for volumetric fuel
- Excludes start-up/shutdown transients
