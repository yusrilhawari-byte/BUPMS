# Combustion Intelligence

**Status:** Engineering Discipline Sprint #1 — BUPMS-018  
**Pattern:** Golden template for all future engineering disciplines

## Discipline Philosophy

Combustion Intelligence is **one engineering discipline, not one KPI**. It aggregates 10 combustion-related capabilities into a single intelligence result consumed by Mission Control, Boiler Workspace, and JARVIS.

The discipline layer is the **highest engineering aggregation** before dashboards consume engineering knowledge.

## Capability Relationship

```
Boiler Efficiency ──┐
Specific Gas ───────┤
Combustion Eff. ────┤
Excess Air ─────────┤
O₂ Analysis ────────┼──→ Combustion Intelligence ──→ Score / Signals / Evidence
CO₂ Analysis ───────┤
CO Analysis ────────┤
Flue Gas Loss ──────┤
Stack Loss ─────────┤
Burner Performance ─┘
```

## Engineering Flow

```
runAllCombustionCapabilities()
        ↓
normalizeCombustionCapabilities()
        ↓
buildCombustionEngineeringSummary()
        ↓
calculateDisciplineScore() [weights from registry.ts]
        ↓
evaluateCombustionCorrelations()
        ↓
publishCombustionSignals()
        ↓
buildCombustionEvidencePackage()
        ↓
CombustionIntelligenceResult
```

## Signal Publishing

Discipline publishes:
- `combustion-healthy` / `combustion-warning` / `combustion-critical`
- `excess-air-high`
- `incomplete-combustion`
- `burner-performance-low`
- `high-fuel-consumption`

Tags: `combustion`, `burner`, `fuel`, `gas`, `efficiency`, `energy`

## Correlation Rules (Discipline Internal)

| Rule | Condition | Conclusion |
| --- | --- | --- |
| Excess Air | Efficiency ↓ + Gas ↑ + O₂ ↑ | Possible excess air |
| Incomplete Combustion | CO ↑ + O₂ deviation | Incomplete combustion |
| Heat Transfer Loss | Stack loss ↑ + Flue gas loss ↑ | Heat transfer loss |
| Burner Inspection | Burner perf ↓ + Efficiency ↓ | Burner inspection required |

## Evidence Package

Contains: Engineering Overview, Capability Summary, Findings, Interpretation, References, Business Impact, Recommendations, Confidence, Related Assets, Engineering Context.

## Future Expansion

New disciplines copy this exact structure:

```
features/engineering-disciplines/
  feedwater/     ← copy combustion pattern
  steam/         ← copy combustion pattern
  water-treatment/
  energy/
  health-index/
```

Register in `features/engineering-disciplines/registry.ts` — no architecture changes.

## Usage

```typescript
import { runCombustionIntelligence } from "@/features/engineering-disciplines/combustion";

const result = runCombustionIntelligence({ equipmentId: "BLR-B-002" });
// result.overallScore, result.signals, result.evidenceSummary
```
