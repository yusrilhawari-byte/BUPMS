# Engineering Intelligence Foundation

**Status:** Architecture Extension — BUPMS-015B  
**Purpose:** Future-proof contracts for intelligence features without refactoring existing capabilities.

## Why This Exists

BUPMS-015A delivered the Correlation Engine as the first intelligence layer. BUPMS-015B extends the platform with reusable foundation modules so future features — Timeline, Probability, Recommendation Ranking, ROI, Sustainability, Knowledge Graph, Digital Twin — can be added without architectural refactoring.

This sprint delivers **zero user-visible features**. It delivers **contracts, registries, and extension points only**.

## Architecture

```
Engineering Capabilities (boiler-efficiency, specific-gas, future...)
        ↓ optional intelligence sections
EngineeringCapabilityIntelligenceExtensions
        ↓
Intelligence Provider Registry
        ↓
Future Engines (Timeline, Probability, ROI, ESG, JARVIS, API)
        ↓
Evidence Drawer / Mission Control / Reports
```

## Folder Structure

```
shared/intelligence/
├── types.ts                          # Core contracts + optional capability extensions
├── timeline-types.ts                 # Timeline foundation
├── probability-types.ts              # Probability foundation
├── recommendation-ranking-types.ts   # Ranking foundation
├── roi-types.ts                      # ROI foundation
├── sustainability-types.ts           # ESG foundation
├── traceability-types.ts             # Formula traceability contracts
├── assumption-types.ts               # Engineering assumption contracts
├── registry.ts                       # Intelligence Provider Registry
├── index.ts                          # Public API
└── README.md

domain/metadata/
├── engineering-assumptions.ts        # Assumption metadata catalog
├── engineering-formula-traceability.ts # Formula traceability metadata
└── engineering-references.ts         # Consolidated reference catalog

shared/business/
├── impact-types.ts                   # Business impact contracts
├── saving-types.ts                   # Saving estimate contracts
├── cost-types.ts                     # Cost projection contracts
└── index.ts
```

## Optional Capability Sections

Every Engineering Capability **may optionally** expose:

| Section | Type | Status |
| --- | --- | --- |
| `timeline` | `TimelineSequence` | Foundation |
| `probability` | `ProbabilityExplanation` | Foundation |
| `recommendationRanking` | `RecommendationRanking` | Foundation |
| `roi` | `ROIResult` | Foundation |
| `engineeringAssumptions` | `AssumptionSet` | Foundation |
| `formulaTraceability` | `TraceabilityChain` | Foundation |
| `sustainabilityImpact` | `SustainabilityImpact` | Foundation |

Existing Boiler Efficiency and Specific Gas capabilities **do not require changes**. They continue compiling and working without these sections.

## How Future Modules Consume This

1. **Implement a provider** conforming to the relevant `*Provider` interface
2. **Register** via `registerTimelineProvider()` (or equivalent) in `registry.ts`
3. **Optionally attach** intelligence sections to capability results using `WithIntelligenceExtensions<T>`
4. **Consume** via registry lookup — no engine modification required

## Extension Strategy

```typescript
// Future capability with optional intelligence
import type { WithIntelligenceExtensions } from "@/shared/intelligence";

type FeedwaterCapabilityResult = WithIntelligenceExtensions<{
  metadata: FeedwaterMetadata;
  calculation: FeedwaterCalculationResult;
  // ... core sections
}>;
```

## Rules

- NO React
- NO UI
- NO calculations in this foundation
- NO duplicated business logic
- Assumptions never declared inside UI components

## Future Sprint Usage

| Sprint Feature | Foundation Used |
| --- | --- |
| Timeline Analysis | `timeline-types.ts` + registry |
| Probability Engine | `probability-types.ts` + registry |
| Recommendation Ranking | `recommendation-ranking-types.ts` |
| ROI Calculator | `roi-types.ts` + `shared/business/` |
| ESG Module | `sustainability-types.ts` |
| Formula Audit | `traceability-types.ts` + `domain/metadata/` |
| JARVIS AI | All types via unified capability + correlation output |
