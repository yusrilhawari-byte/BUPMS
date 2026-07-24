# Engineering Correlation Engine v1

**Status:** Intelligence Layer — BUPMS-015A  
**Architecture:** FROZEN — no UI logic, no engineering calculations

## Purpose

The Correlation Engine connects multiple Engineering Capability outputs into a single engineering conclusion. It is the intelligence layer of BUPMS — the single source of truth for:

- Engineering Correlation
- Engineering Confidence
- Recommendation Priority
- Business Impact
- AI Recommendation (JARVIS-ready)

It does **NOT** perform engineering calculations. It consumes capability outputs and evaluates relationships.

## Architecture

```
features/engineering-correlation/
├── index.ts                  # Orchestrator + capability normalizers
├── types.ts                  # Shared contracts (AI-ready output)
├── registry.ts               # Capability relationship registry
├── correlation-rules.ts      # Configurable engineering rules
├── correlation-engine.ts     # Positive/negative/none/unknown evaluation
├── confidence-engine.ts      # Data-driven confidence (60/80/95%)
├── priority-engine.ts        # LOW/MEDIUM/HIGH/CRITICAL priority
├── impact-engine.ts          # Reusable business impact engine
├── correlation-builder.ts    # Engineering findings + summary
├── recommendation-builder.ts # Final recommendation
├── evidence-builder.ts       # Correlation evidence package
└── README.md
```

## Engineering Flow

```
Capability Outputs (normalized to CapabilityResult)
        ↓
Correlation Engine (correlation-engine.ts)
        ↓
Confidence Engine (confidence-engine.ts)
        ↓
Priority Engine (priority-engine.ts)
        ↓
Impact Engine (impact-engine.ts)
        ↓
Recommendation Builder (recommendation-builder.ts)
        ↓
Evidence Builder (evidence-builder.ts)
        ↓
Evidence Drawer / Mission Control / JARVIS / API
```

## Folder Responsibility

| Module | Responsibility |
| --- | --- |
| `types.ts` | All shared contracts — CapabilityResult, Correlation, AI-ready output |
| `registry.ts` | Which capabilities relate to which — future capabilities register here |
| `correlation-rules.ts` | Engineering rules only (Efficiency↓ + Gas↑ = Strong) |
| `correlation-engine.ts` | Evaluates rules against capability signals |
| `confidence-engine.ts` | 1 supporting = 60%, 2 = 80%, 3+ = 95% |
| `priority-engine.ts` | Severity + confidence + impact + capability count |
| `impact-engine.ts` | Gas/steam/water/chemical/electricity → cost projections |
| `correlation-builder.ts` | Engineering findings and correlation summary |
| `recommendation-builder.ts` | Final recommendation with inspection order |
| `evidence-builder.ts` | Correlation evidence package for drawer |
| `index.ts` | `runEngineeringCorrelationEngine()` — single entry point |

## How New Capability Registers

1. Implement capability under `features/engineering-capabilities/<id>/`
2. Add entry to `registry.ts` with `relatedTo` relationships
3. Add correlation rules to `correlation-rules.ts` if needed
4. Add normalizer function in `index.ts` (e.g. `normalizeFeedwater()`)
5. Register in `resolveCapabilities()` — **no engine module changes required**

## Future Expansion

- JARVIS consumes `EngineeringCorrelationResult` directly
- API/PDF/Excel/Reports consume the same AI-ready object
- Additional capabilities plug in via registry + normalizer only

## AI-Ready Output

```typescript
const result = runEngineeringCorrelationEngine();
// result.capabilities     — normalized capability outputs
// result.correlations     — evaluated relationships
// result.confidence       — data-driven confidence
// result.priority         — engineering priority
// result.businessImpact   — cost projections
// result.recommendation   — final recommendation
// result.evidence         — drawer-ready evidence package
```
