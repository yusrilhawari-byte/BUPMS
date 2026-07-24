# Water Treatment Intelligence

**Sprint:** BUPMS-022  
**Status:** Production foundation — fourth permanent engineering discipline  
**Purpose:** Complete boiler water treatment engineering analysis

## Discipline Pipeline

```
runWaterTreatmentIntelligence()
  → runAllWaterTreatmentCapabilities()     [10 capabilities]
  → normalizeWaterTreatmentCapabilities()
  → calculateWaterTreatmentDisciplineScore()   [registry weights]
  → evaluateWaterTreatmentCorrelations()
  → buildWaterTreatmentExecutiveSummary()
  → buildWaterTreatmentBusinessImpact()    [shared/business]
  → buildWaterTreatmentConfidenceBreakdown()
  → buildWaterTreatmentRecommendationSummary()
  → publishWaterTreatmentSignals()         [Signal Bus builder]
  → buildWaterTreatmentEvidencePackage()
```

## Capabilities (10)

| ID | Weight |
| --- | --- |
| softener-performance | 0.11 |
| resin-health | 0.09 |
| water-hardness | 0.11 |
| conductivity-management | 0.10 |
| ph-management | 0.09 |
| chemical-dosing | 0.10 |
| blowdown-optimization | 0.10 |
| cycles-of-concentration | 0.09 |
| deaerator-water-quality | 0.08 |
| overall-water-treatment | 0.13 |

Weights sum to **1.0** — defined in `registry.ts` only.

## Boiler Health Integration

- Weight: **0.20** (combustion 0.35, feedwater 0.25, steam 0.20, water treatment 0.20)
- `mapWaterTreatmentToHealthDiscipline()`
- `buildPriorityActionsFromWaterTreatment()`
- `assessWaterTreatmentRisk()`

## Code Generation

```bash
node scripts/generate-water-treatment-capabilities.mjs
```

## Template Discipline

This module follows the same architecture as Combustion, Feedwater, and Steam — suitable as the permanent template for Cooling Water, Condensate, Energy, Emission, and Environmental Intelligence disciplines.
