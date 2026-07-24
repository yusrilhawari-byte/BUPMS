# Volume 05 — Formula Input Matrix

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2  
**Export:** [Formula-Input-Matrix.csv](./Formula-Input-Matrix.csv)

---

## Purpose

Document required, optional, estimated, and unavailable inputs for every formula, with fallback strategies.

---

## Input Classification

| Class | Definition | Confidence Impact |
| --- | --- | --- |
| **Required** | Formula cannot execute without this input | — |
| **Optional** | Improves accuracy when available | +confidence |
| **Estimated** | Default or virtual value used | −confidence |
| **Unavailable** | Known gap; fallback applied | −confidence (major) |

---

## Key Formula Input Profiles

### FMT-BLR-001 — Boiler Efficiency

```
Required:     Steam Flow, Steam Enthalpy, Feedwater Enthalpy, Fuel Flow, Fuel HHV
Optional:     Ambient Temperature, Humidity, Blowdown Rate
Estimated:    Enthalpy from pressure/temp if IF97 unavailable
Unavailable:  Draft Health (Virtual) → use design enthalpy fallback
Fallback:     Use saturated steam enthalpy at measured pressure
```

### FMT-GAS-001 — Gas Usage

```
Required:     Current Totalizer (Vb), Previous Totalizer (Vb)
Optional:     Interval Hours (defaults to config)
Estimated:    Previous from last observation record
Unavailable:  Instantaneous flow → do not substitute; require totalizer
Fallback:     Reject negative delta; flag meter rollover
```

### FMT-GAS-004 — Volume Conversion

```
Required:     Volume, Source Measurement Type, Target Measurement Type
Optional:     Actual Pressure, Actual Temperature, Compressibility Z
Estimated:    Z from AGA8-G2 config default (1.0 at base)
Unavailable:  Line conditions → use config reference P/T
Fallback:     GasMeasurementConfig plant defaults
```

### FMT-WTR-001 — Cycles of Concentration

```
Required:     Boiler Water Conductivity, Feedwater Conductivity
Optional:     TDS, Chloride (alternative ratio methods)
Estimated:    None
Unavailable:  Laboratory sample → use last lab value with stale flag
Fallback:     Manual operator entry from patrol
```

### FMT-DSC-CMB-007 — Excess Air (O₂ Method)

```
Required:     O₂ Measured (% dry flue gas)
Optional:     Fuel Type (for stoichiometric O₂ reference)
Estimated:    Stoichiometric O₂ from fuel default (natural gas)
Unavailable:  CO, CO₂ correction → use uncorrected O₂ method
Fallback:     Air flow method (FMT-CMB-001) if O₂ analyzer offline
```

### FMT-ENR-008 — EnPI

```
Required:     Current Energy, Baseline Energy
Optional:     Production normalization (current/baseline output)
Estimated:    Baseline from prior-year average
Unavailable:  Weather correction → document in assumption library
Fallback:     Non-normalized EnPI with limitation flag
```

---

## EVR Input Binding

| EVR Variable | Source | Input Class |
| --- | --- | --- |
| GAS.METER.TOTALIZER.VB | Manual operator patrol | Required |
| BLR.STEAM.FLOW | SCADA/PLC | Required |
| BLR.O2 | SCADA | Required for excess air |
| BLR.WQ.COND | Manual laboratory | Required |
| BLR.FUEL.FLOW | SCADA (instantaneous) | Optional (superseded by totalizer chain) |

---

## Fallback Strategy Hierarchy

1. Use same-instrument historical value (stale flag if > 2 intervals old)
2. Use calculated estimate from correlated variable
3. Use design/specification default
4. Mark formula result as **Estimated** confidence
5. Do not execute if safety-critical and required input missing

---

## Input Validation Rules

- All numeric inputs validated before formula execution (`validation.helper.ts`)
- Totalizer monotonicity enforced in gas chain
- Conductivity values must be positive non-zero for CoC
- Enthalpy values must be physically consistent (h_steam > h_fw)
