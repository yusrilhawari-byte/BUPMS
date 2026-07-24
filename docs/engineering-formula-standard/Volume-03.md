# Volume 03 — Engineering Formula Library

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2  
**Total Formulas:** 138 (see [Formula-Library.csv](./Formula-Library.csv))

---

## Purpose

Volume 03 documents every formula's engineering meaning, equation, inputs, outputs, limitations, and consumers.

---

## Tier 1 — Core Thermodynamic Formulas

### FMT-BLR-001 — Boiler Efficiency (Direct Method)

| Field | Value |
| --- | --- |
| **Purpose** | Quantify thermal conversion efficiency of fired steam generator |
| **Engineering Meaning** | Percentage of fuel energy converted to useful steam energy |
| **Equation** | η = (ṁ_steam × (h_steam − h_fw)) / (ṁ_fuel × HHV) × 100 |
| **Inputs** | steamFlowRate (t/h), steamEnthalpy (kJ/kg), feedwaterEnthalpy (kJ/kg), fuelConsumptionRate, fuelCalorificValue (kJ/kg) |
| **Output** | efficiency (%) |
| **Dependencies** | FMT-GAS-007 (fuel energy), IF97 or steam tables for enthalpy |
| **Consumers** | Performance Engine, Rule Engine, Capability Layer, Dashboard, Shift Report |
| **Limitations** | Steady-state; excludes blowdown/radiation in simplified direct form; enthalpy source must be consistent |
| **Module** | `features/engineering-calculation/boiler/boiler-efficiency.formula.ts` |

### FMT-BLR-004 — Equivalent Evaporation

| Field | Value |
| --- | --- |
| **Purpose** | Express boiler output as equivalent evaporation rate |
| **Equation** | EV = (ṁ_steam × (h_steam − h_fw)) / L_vap |
| **Inputs** | steamFlowRate, steamEnthalpy, feedwaterEnthalpy, latentHeatOfVaporization |
| **Output** | equivalent evaporation (t/h) |
| **Standard** | ASME PTC 4 |

### FMT-BLR-005 — Boiler Load Percentage

| Field | Value |
| --- | --- |
| **Purpose** | Operating load relative to MCR |
| **Equation** | Load% = (actualSteamOutput / ratedCapacity) × 100 |
| **Inputs** | actualSteamOutput, ratedCapacity |
| **Output** | load (%) |

---

## Tier 1 — Combustion Formulas

### FMT-CMB-001 — Excess Air (Air Flow Method)

| Equation | EA% = ((actualAirFlow − theoreticalAirFlow) / theoreticalAirFlow) × 100 |
| **Standard** | ASME PTC 30 |
| **Module** | `features/engineering-calculation/combustion/excess-air.formula.ts` |

### FMT-DSC-CMB-007 — Excess Air (O₂ Method)

| Equation | EA = ((O₂/(21−O₂))/(O₂_stoich/(21−O₂_stoich)) − 1) × 100 |
| **Inputs** | o2Measured (% dry flue gas) |
| **Standard** | ASME PTC 30 |
| **Note** | Preferred method when O₂ analyzer available |

### FMT-CMB-002 — Combustion Efficiency

| Equation | η_comb = ((Q_fuel − (L_stack + L_rad + L_bd)) / Q_fuel) × 100 |
| **Dependencies** | FMT-HTL-001, FMT-HTL-002, FMT-HTL-003 |

---

## Tier 1 — Heat Transfer Formulas

### FMT-HTL-001 — Stack Heat Loss

| Equation | L_stack% = (ṁ_fg × (h_fg − h_amb)) / Q_fuel × 100 |
| **Sensitivity** | High — ±1°C stack temperature ≈ 0.1% efficiency impact |

### FMT-HTL-004 — Total Heat Loss

| Equation | L_total% = L_stack% + L_bd% + L_rad% |
| **Consumers** | Combustion efficiency, boiler health |

---

## Tier 1 — Water Treatment Formulas

### FMT-WTR-001 — Cycles of Concentration

| Equation | CoC = C_boiler / C_feedwater |
| **Inputs** | boilerWaterConductivity (µS/cm), feedwaterConductivity (µS/cm) |
| **Alternative** | TDS or chloride ratio when conductivity unavailable |
| **Standard** | ASME PTC 4 / Plant Standard WTR-002 |

### FMT-WTR-002 — Blowdown Percentage

| Equation | BD% = (blowdownFlowRate / feedwaterFlowRate) × 100 |

---

## Tier 1 — Gas Measurement Chain (Plant A)

### FMT-GAS-001 — Gas Usage

| Equation | GasUsage = CurrentTotalizer − PreviousTotalizer |
| **Instrument** | Dresser G650 + miniELCOR AGA8-G2 (Vb totalizer) |
| **EVR Binding** | `GAS.METER.TOTALIZER.VB` → `BLR.CALC.GAS.USAGE` |

### FMT-GAS-004 — Actual to Base Volume

| Equation | V_base = V_actual × (P_act/P_ref) × (T_ref/T_act) × (Z_ref/Z_act) |
| **Config** | `GasMeasurementConfig` — no hardcoded plant constants |

### FMT-GAS-005 — Base to Normal Volume

| Equation | V_nm3 = V_sm3 × (P_src/P_tgt) × (T_tgt/T_src) |

### FMT-GAS-007 — Fuel Energy

| Equation | Energy = Vb × HHV |
| **HHV Default** | 38,500 kJ/Sm³ (Plant A config) |

### FMT-GAS-008 — Specific Fuel Consumption

| Equation | SFC = GasUsage / SteamProduction |
| **Unit** | Sm³/t |

---

## Tier 1 — Energy & Economics

### FMT-ENR-008 — EnPI

| Equation | EnPI% = ((E_current − E_baseline) / E_baseline) × 100 |
| **Standard** | ISO 50006 |

### FMT-ENR-005 / FMT-ENR-006 — Cost Formulas

| Fuel Cost | Cost = fuelConsumption × unitFuelPrice |
| Steam Cost | SteamCost = fuelCost / steamGenerated |

---

## Tier 2 — Discipline Capability Indices (34 formulas)

All FMT-DSC-* formulas follow the meta pattern:

```
Performance Index = f(measured variables, healthy targets)
Performance Score = clamp(PI − confidencePenalty × 0.1, 0, 100)
```

See [Formula-Library.csv](./Formula-Library.csv) for complete equation summaries.

---

## Tier 2 — Utility & Analytics (10 formulas)

| ID | Equation |
| --- | --- |
| FMT-UTL-001 | Avg = Σ(values) / n |
| FMT-UTL-004 | Δ = currentValue − previousValue |
| FMT-UTL-006 | slope = linear regression on time series |
| FMT-PER-001 | Deviation = value − target |
| FMT-PER-002 | PctDev = ((value − target) / target) × 100 |

---

## Tier 3 — Domain Layer Stubs (26 formulas)

Domain formulas in `domain/**/calculations.ts` are **registered as Draft**. Production math currently executes in `features/engineering-calculation/`. Domain migration is planned post-v1.0.

---

## Tier 3 — EVR Derived Bindings (10 formulas)

| EVR Code | Formula ID | Status |
| --- | --- | --- |
| BLR.CALC.GAS.USAGE | FMT-GAS-001 | Production |
| BLR.CALC.GAS.FLOW.SM3 | FMT-GAS-002 | Production |
| BLR.CALC.GAS.FLOW.NM3 | FMT-GAS-005 | Production |
| BLR.CALC.FUEL.ENERGY | FMT-GAS-007 | Production |
| BLR.CALC.SFC | FMT-GAS-008 | Production |
| BLR.EFF.GROSS | FMT-BLR-001 | Verified (partial inputs) |
| BLR.DER.EXCESS.AIR | FMT-EVR-008 | Draft |
| BLR.DER.STACK.LOSS | FMT-EVR-009 | Draft |

---

## Complete Library Export

All 138 formulas: [Formula-Library.csv](./Formula-Library.csv)
