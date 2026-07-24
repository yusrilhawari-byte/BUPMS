# Specific Gas Consumption Engineering Capability

**Capability ID:** `specific-gas`  
**Reference Standard:** ASME PTC 4 · ISO 50001 · Plant Internal Benchmark  
**Status:** Golden Template Copy — BUPMS-014A

## Purpose

Answers the business question: **Why is gas consumption increasing?**

And the engineering question: **How many Nm³ of gas are required to produce one ton of steam?**

This capability follows the Boiler Efficiency capability structure exactly. It is the copy-adapt pattern for all future engineering capabilities.

## Engineering Flow

```
SPECIFIC_GAS_SIMULATION_INPUT (variables.ts)
        ↓
calculateSpecificGasConsumption() (formula.ts)
  → SGC: 87.2 Nm³/ton | Deviation: +4.2 | Status: warning
        ↓
buildSpecificGasEvidence() (evidence.ts)
        ↓
buildSpecificGasRecommendation() (recommendation.ts)
        ↓
runSpecificGasCapability() (index.ts)
        ↓
mapSpecificGasToDrawerEvidence() (map-to-drawer-evidence.ts)
        ↓
EvidenceDrawer (shared/evidence)
```

## Business Flow

```
Additional Gas (Nm³/h above target)
        ↓
Additional Fuel Cost (USD/h placeholder)
        ↓
Annual Projection (USD/year placeholder)
```

## Files

| File | Responsibility |
| --- | --- |
| `metadata.ts` | Capability ID, references, unit, display precision |
| `variables.ts` | 9 engineering input variables + simulation dataset |
| `thresholds.ts` | Excellent / Normal / Warning / Critical bands |
| `formula.ts` | SGC = Gas / Steam, performance index, status |
| `validation.ts` | Reference dataset with PASS / WARNING / FAIL |
| `evidence.ts` | Observation, interpretation, trend, business impact |
| `recommendation.ts` | Root causes, inspection, savings placeholders |
| `index.ts` | Pipeline orchestration |
| `map-to-drawer-evidence.ts` | Capability → drawer mapper |

## Integration

- `features/boiler-health/data/boiler-health-data.ts` — replaces `fuel-per-ton` KPI
- `features/boiler-health/components/boiler-workspace.tsx` — opens capability evidence
- `lib/constants/investigation-routes.ts` — `buildSpecificGasCapabilityRoute()`
- Mission Control reuses existing KPI card (no duplicated UI)

## Future Expansion

Copy this folder, rename capability ID, implement domain-specific formula and thresholds, wire KPI in boiler-health data builder. Do not create new architectural patterns.
