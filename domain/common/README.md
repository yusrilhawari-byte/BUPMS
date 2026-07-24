# Common Domain

## Purpose

Provides shared engineering utilities used across all BUPMS domain modules. Contains no business-domain-specific formulas — only cross-cutting mathematical and formatting helpers.

## Future Calculations

- Percentage and ratio calculations
- Moving average and statistical smoothing
- Trend direction detection with threshold bands
- Engineering unit conversion registry
- Precision rounding and significant figures
- Engineering number formatting for UI and reports

## Who Will Use It

| Consumer | Usage |
| --- | --- |
| `domain/boiler` | Efficiency percentages, rounding |
| `domain/water-treatment` | CoC ratios, formatting |
| `domain/combustion` | Excess air percentages |
| `domain/energy` | EnPI trends, SEC formatting |
| Feature Layer | KPI comparison direction derivation (future) |
| PDF Report Generator | Consistent number formatting |

## Dependencies

- `shared/interfaces` — `ComparisonDirection` type for trend direction output

## Rules

- Pure TypeScript only — no React, UI, or database access
- Must remain domain-agnostic — no boiler/water/combustion-specific logic
