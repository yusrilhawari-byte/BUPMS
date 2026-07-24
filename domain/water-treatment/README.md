# Water Treatment Domain

## Purpose

Encapsulates water treatment engineering calculations including cycles of concentration, blowdown, condensate recovery, softener sizing, and chemical dosing.

## Future Calculations

- Cycles of concentration (conductivity, TDS, chloride methods)
- Blowdown rate optimization
- Condensate return analysis with trap loss correction
- Softener capacity and regeneration scheduling
- Chemical consumption forecasting

## Who Will Use It

| Consumer | Usage |
| --- | --- |
| Mission Control | Feedwater and condensate KPIs |
| Water Treatment Workspace | Treatment system monitoring |
| Boiler Workspace | Makeup water impact on efficiency |
| Reports | Water balance and chemical usage reports |
| JARVIS Engine | Water quality deviation diagnosis |

## Dependencies

- `domain/common` — percentage, rounding, engineering formatting
- `domain/boiler` — steam generation cross-references (future)

## Rules

- Pure TypeScript only — no React, UI, or database access
- Water chemistry formulas live here exclusively
