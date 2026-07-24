# Energy Domain

## Purpose

Encapsulates plant-wide energy performance calculations including SEC, EnPI, COP, heat recovery, and energy savings analysis per ISO 50001 principles.

## Future Calculations

- Specific Energy Consumption (SEC) normalization
- Energy Performance Indicator (EnPI) per ISO 50006
- Coefficient of Performance (COP) for recovery systems
- Heat recovery efficiency (economizer, condensate, blowdown)
- Energy saving quantification with cost impact

## Who Will Use It

| Consumer | Usage |
| --- | --- |
| Mission Control | Energy KPIs and EnPI trending |
| Reports | Energy performance and savings reports |
| JARVIS Engine | Energy optimization recommendations |
| PDF Report Generator | Regulatory and management reporting |
| API Services | Energy benchmarking endpoints |

## Dependencies

- `domain/common` — percentage, moving average, engineering formatting
- `domain/boiler` — fuel and steam energy cross-references (future)

## Rules

- Pure TypeScript only — no React, UI, or database access
- ISO 50001 normalization logic lives here exclusively
