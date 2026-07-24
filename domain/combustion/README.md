# Combustion Domain

## Purpose

Encapsulates combustion analysis calculations including excess air, oxygen correction, combustion efficiency, and flue gas loss estimation.

## Future Calculations

- Excess air from O₂/CO₂ measurements
- Oxygen setpoint correction and efficiency impact
- Combustion efficiency (direct and indirect methods)
- Flue gas loss correlations (Siegert, simplified)

## Who Will Use It

| Consumer | Usage |
| --- | --- |
| Mission Control | Combustion-related KPIs and alarms |
| Combustion Workspace | Burner tuning and O₂ optimization |
| Boiler Workspace | Stack loss and efficiency linkage |
| JARVIS Engine | Combustion inefficiency root-cause analysis |
| API Services | Real-time combustion monitoring endpoints |

## Dependencies

- `domain/common` — percentage, rounding, trend direction
- `domain/boiler` — stack loss cross-references (future)

## Rules

- Pure TypeScript only — no React, UI, or database access
- Fuel-specific stoichiometry tables will live in this module
