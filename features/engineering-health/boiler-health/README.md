# Boiler Health Index

**Status:** Engineering Intelligence Sprint #2 — BUPMS-019  
**Purpose:** Highest engineering abstraction before AI, reporting, and fleet analytics

## Health Philosophy

The Boiler Health Index (BHI) is the **executive engineering summary** for one boiler. It consumes **Engineering Discipline Results only** — never raw capability formulas.

One boiler → one health score → one grade → one executive summary → one priority list → one confidence → one evidence package.

## Discipline Aggregation

```
Combustion Intelligence ──┐
Feedwater Intelligence  ──┼──→ Boiler Health Index ──→ Mission Control / Workspace
Steam Intelligence      ──┤
Water Treatment         ──┤
Energy Intelligence     ──┘
```

Currently only Combustion Intelligence is active. Future disciplines register in `features/engineering-health/registry.ts`.

## Scoring Flow

```
Collect active discipline results
        ↓
applyDisciplineWeights()  ← registry.ts
        ↓
calculateOverallHealthScore()
        ↓
deriveHealthGrade() / deriveHealthStatus()
        ↓
buildHealthBadge()
```

## Executive Insight Flow

```
Discipline findings + risks
        ↓
buildExecutiveSummary()
        ↓
buildPriorityActions()
        ↓
buildExecutiveEvidencePackage()
        ↓
BoilerHealthResult
```

## Health Grades

| Grade | Score |
| --- | --- |
| A+ | ≥ 95 |
| A | 90–94 |
| B | 80–89 |
| C | 70–79 |
| D | 60–69 |
| Critical | < 60 |

## Future Discipline Plug-in

1. Implement discipline (copy Combustion pattern)
2. Register in `features/engineering-health/registry.ts` with weight
3. Add collector branch in `index.ts`
4. BHI automatically enriches — no architecture changes

## Usage

```typescript
import { runBoilerHealthIndex } from "@/features/engineering-health/boiler-health";

const health = runBoilerHealthIndex({ equipmentId: "BLR-B-002", boilerName: "Boiler B" });
// health.overallHealthScore, health.healthGrade, health.executiveSummary
```
