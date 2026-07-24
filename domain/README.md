# BUPMS Domain Layer

## Purpose

The Domain Layer is the **single source of engineering calculations** for BUPMS. All boiler, water treatment, combustion, and energy formulas live here — never in React components, API routes, or UI hooks.

## Module Structure

```
domain/
  boiler/             Boiler efficiency, steam, heat loss
  water-treatment/    CoC, blowdown, condensate, softener
  combustion/         Excess air, O₂ correction, flue gas loss
  energy/             SEC, EnPI, COP, heat recovery, savings
  common/             Percentage, moving average, units, formatting
  index.ts            Barrel export
```

Each module contains:

| File | Purpose |
| --- | --- |
| `types.ts` | Input/output type definitions |
| `calculations.ts` | Engineering functions (pure TypeScript) |
| `index.ts` | Public API exports |
| `README.md` | Module purpose, consumers, dependencies |

## Rules

- **No React, JSX, UI, Tailwind, API, or database**
- **Pure TypeScript** — deterministic functions with typed inputs/outputs
- **JSDoc on every function** — parameter, return, and TODO markers
- **Placeholder implementations** — throw `TODO` until formulas are validated

## Consumption Pattern

```typescript
// Feature layer calls domain — never the reverse
import { calculateBoilerEfficiency } from "@/domain/boiler";
import { calculateTrendDirection } from "@/domain/common";

const result = calculateBoilerEfficiency({ fuelEnergyInput, steamEnergyOutput });
```

Domain modules may depend on `domain/common` and `shared/interfaces`. They must not import from `features/`, `components/`, or `app/`.

## Future Implementation Order

1. `domain/common` — utilities (percentage, formatting, units)
2. `domain/boiler` — efficiency and steam calculations
3. `domain/combustion` — excess air and flue gas loss
4. `domain/water-treatment` — CoC and blowdown
5. `domain/energy` — SEC and EnPI

Each implementation replaces the `throw new Error("TODO: …")` stub without changing function signatures.
