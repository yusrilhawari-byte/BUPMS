# Boiler Domain

## Purpose

Encapsulates boiler performance engineering calculations for BUPMS. Provides a single source of truth for boiler efficiency, steam generation, fuel consumption, and heat loss analysis.

## Future Calculations

- Direct and indirect boiler efficiency (ASME PTC 4.1)
- Steam generation totals and load profiling
- Specific gas consumption (SGC) normalization
- Stack and radiation loss estimation
- Multi-boiler aggregation and ranking support

## Who Will Use It

| Consumer | Usage |
| --- | --- |
| Mission Control | Executive KPI derivation |
| Boiler Workspace | Real-time performance monitoring |
| Reports | PDF and trend report generation |
| JARVIS Engine | Root-cause analysis and recommendations |
| API Services | Server-side calculation endpoints |

## Dependencies

- `domain/common` — percentage, rounding, unit conversion utilities
- `shared/interfaces` — input/output mapping at the feature boundary (future)

## Rules

- Pure TypeScript only — no React, UI, or database access
- All functions must be deterministic given the same inputs
- Implement formulas here — never in React components
