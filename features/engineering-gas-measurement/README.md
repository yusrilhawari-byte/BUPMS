# Gas Measurement Standardization & Fuel Consumption Engine

**Ticket:** APP-004I  
**Module:** `features/engineering-gas-measurement/`

## Measurement Philosophy

BUPMS treats gas measurement as an **engineering traceability chain**, not a single SCADA tag. Plant instrumentation for Plant A:

| Component | Model | Role |
|-----------|-------|------|
| Gas Meter | Dresser G650 | Primary volume (Vm) — actual uncorrected volume (m³) |
| Volume Converter | miniELCOR | AGA8-G2 correction to base volume (Vb) |
| Base Pressure | 14.7 psi (101.325 kPa) | Configurable per plant |
| Base Temperature | 60°F (15.56°C) | Configurable per plant |
| Base Compressibility | 1.000 | Configurable (AGA8-G2) |

**Primary Volume (Vm)** = actual volume at line conditions (m³).  
**Base Volume (Vb)** = standard/base volume (Sm³ @ configured base P/T/Z).  
**Normal Volume (Nm³)** = volume at normal reference temperature (default 0°C), derived via Volume Conversion Engine.

The legacy label `Nm³/h` on instantaneous SCADA tags was incorrect for this plant. BUPMS now uses **Sm³/h** for base-volume flow and derives **equivalent Nm³/h** only through the conversion engine.

---

## Architecture

```
Operator Input (GAS.METER.TOTALIZER.VB)
        ↓
FuelConsumptionEngine
  GasUsage = CurrentTotalizer − PreviousTotalizer
  AverageFlow = GasUsage / IntervalHours
        ↓
VolumeConversionEngine
  Sm³ → Nm³ (configurable T/P/Z)
        ↓
Energy & KPI Layer
  Fuel Energy (MMBTU), SFC, Boiler Efficiency link
        ↓
Evidence Chain + Engineering Metadata
        ↓
Engineering Snapshot / Observations
```

---

## Configuration (`GasMeasurementConfig`)

All base conditions are **configuration-driven** — no hardcoded plant constants in engine formulas.

| Field | Purpose |
|-------|---------|
| `measurementType` | `actual-volume` \| `base-volume` \| `normal-volume` |
| `referencePressureKPa` | Base/reference pressure |
| `referenceTemperatureC` | Base/reference temperature |
| `normalReferenceTemperatureC` | Normal volume basis (0°C, 15°C, 20°C, etc.) |
| `compressibilityMethod` | `AGA8-G2` \| `fixed` \| `ideal-gas` |
| `baseCompressibility` | Z-factor at base conditions |
| `heatingValue` / `heatingValueUnit` | HHV for energy calculations |
| `timeIntervalHours` | Default observation interval |
| `engineeringUnit` | Primary engineering unit (Sm³) |

Presets: `BASE_TEMPERATURE_PRESETS` supports 0°C, 15°C, 15.56°C (AGA), 20°C for multi-plant readiness.

---

## Volume Conversion

General form (actual → base):

```
V_target = V_actual × (P_actual / P_ref) × (T_ref / T_actual) × (Z_ref / Z_actual)
```

Base → normal:

```
V_target = V_source × (P_source / P_target) × (T_target / T_source)
```

Reference pressure and temperature are read from `GasMeasurementConfig` at runtime.

---

## AGA8-G2

The miniELCOR applies AGA Report No. 8 (Detail/G2) compressibility correction. BUPMS models this via `compressibilityMethod: "AGA8-G2"` with configurable `baseCompressibility`. Line-condition compressibility can be supplied when available; otherwise base Z is used.

---

## Evidence Chain

Every calculated KPI remains traceable:

1. Raw Meter Reading  
2. Primary Volume (Vm)  
3. Base Volume (Vb)  
4. Gas Usage  
5. Average Flow  
6. Equivalent Nm³/h  
7. Fuel Energy (MMBTU)  
8. Specific Fuel Consumption  
9. Boiler Efficiency (when linked)

Each step includes source, unit, and formula where applicable.

---

## Engineering Metadata

Every calculated parameter includes:

- Formula  
- Variables  
- Units  
- Source  
- Confidence (`high` \| `medium` \| `low`)  
- Engineering Notes  
- Evidence Reference  

Built via `buildEngineeringMetadata()`.

---

## Logsheet Integration

**Operator enters only:** Base Totalizer (Vb) at checkpoint timestamp.

**System auto-calculates:**

- Gas Usage (Sm³)  
- Average Sm³/h  
- Equivalent Nm³/h  
- Fuel Energy (MMBTU)  
- Specific Fuel Consumption (Sm³/t) — when steam production is available  

Trigger variable: `GAS.METER.TOTALIZER.VB` on Gas Regulator checkpoint.

---

## Validation Rules

Engineering warnings only — **never throws**:

| Condition | Behaviour |
|-----------|-----------|
| Negative consumption | Warning |
| Interval = 0 | Warning |
| Missing previous reading | Warning (first reading establishes baseline) |
| Invalid totalizer (NaN, negative) | Warning |

Run validation: `npm test`

---

## Engineering Assumptions

1. Totalizer readings are cumulative base volume (Vb) from miniELCOR, not raw pulse counts (raw counts supported in evidence chain when provided).
2. Previous totalizer is stored per equipment between observations.
3. Heating value is plant-configured HHV in kJ/Sm³ unless overridden.
4. Steam production for SFC is sourced from `BLR.STEAM.FLOW` when available in the same mission.
5. Equivalent Nm³/h is a **converted engineering equivalent**, not a direct meter reading.

---

## Future Extension Points

| Extension | Mechanism |
|-----------|-----------|
| Multi-plant base conditions | `getGasMeasurementConfig(plantId)` + `BASE_TEMPERATURE_PRESETS` |
| Live AGA8 Z-factor | Pass `actualCompressibility` into `VolumeConversionInput` |
| Server-backed totalizer state | Replace `localStorage` in `logsheet-gas-calculator.ts` |
| Real-time SCADA cross-check | Compare `BLR.FUEL.FLOW` (Sm³/h) vs calculated average flow |
| Additional meters | New `GasMeasurementConfig` per meter + EVR equipment binding |
| Boiler efficiency coupling | Pass `boilerEfficiencyPercent` into `runGasMeasurementPipeline()` |

---

## Related Modules

| Module | Path |
|--------|------|
| Capability wrapper | `features/engineering-capabilities/gas-measurement/` |
| Logsheet bridge | `features/production-logsheet/bridges/gas-measurement-bridge.ts` |
| Formula registry | `features/engineering-calculation/energy/gas-*.formula.ts` |
| Capability index | `features/engineering-gas-measurement/registry/capability-index.ts` |
| Combustion discipline | `features/engineering-disciplines/combustion/` |
