# Contributing to BUPMS

Thank you for contributing to the Boiler Utility Performance Management System. This guide defines the rules for all development on BUPMS Version 1.0.

## Architecture Status

**The core architecture is FROZEN** as of BUPMS-004B-R3. No structural changes until Version 1.0 is complete. New code must fit within the existing layer model.

```
UI Layer → Feature Layer → Domain Layer → Data Layer → Infrastructure Layer
```

See `docs/architecture.md` and `docs/ADR/` for full details.

---

## Folder Rules

| Folder | Purpose | May import from |
| --- | --- | --- |
| `app/` | Routes and page composition | `features/`, `components/` |
| `components/` | Shared UI and layout | `shared/`, `lib/`, `domain/common` (formatting only) |
| `features/` | Feature-specific UI and data | `components/`, `shared/`, `domain/` |
| `domain/` | Engineering calculations | `shared/interfaces`, `domain/common`, `domain/metadata` |
| `shared/` | Interfaces, config, evidence, audit, export | `domain/metadata` (types only) |
| `lib/` | Infrastructure (auth, prisma, charts) | `shared/`, `domain/` |

**Never import upward** (domain must not import from features or components).

---

## Naming Conventions

| Item | Convention | Example |
| --- | --- | --- |
| Feature folders | kebab-case | `water-treatment/` |
| React components | PascalCase file and export | `LoginForm.tsx` |
| Hooks | camelCase with `use` prefix | `useLoginForm.ts` |
| Domain functions | camelCase with `calculate` prefix | `calculateBoilerEfficiency()` |
| Shared interfaces | `I` prefix | `IKpiCard`, `IAlarm` |
| Config constants | SCREAMING_SNAKE_CASE | `KPI_THRESHOLDS` |
| Data files | kebab-case with `-data` suffix | `kpi-data.ts` |

---

## Component Rules

### Do

- Use shared components from `components/ui/` and `components/layout/`
- Accept typed props using `shared/interfaces/` types
- Keep components focused on rendering and user interaction
- Use `SectionCard`, `HealthBadge`, `TrendSparkline`, `TrendChart` for consistency

### Don't

- Hardcode KPI thresholds or alarm colors — use `shared/config/`
- Put engineering formulas in components or hooks
- Create feature-specific copies of shared UI components
- Add decorative animations — subtle hover only

---

## Domain Rules

### Do

- Add new calculations to the appropriate `domain/` module
- Include JSDoc with `@param`, `@returns`, and `TODO` markers
- Define input/output types in `domain/<module>/types.ts`
- Register formula metadata in `domain/metadata/formula-reference.ts`
- Write unit tests for domain functions (when implemented)

### Don't

- Import React, JSX, Tailwind, or database clients in `domain/`
- Duplicate formulas across domain modules
- Implement formulas without referencing engineering standards in metadata

---

## Feature Rules

### Do

- Colocate feature code in `features/<module>/`
- Split data into separate files under `features/<module>/data/`
- Export public API through `features/<module>/index.ts`
- Call `domain/` functions for calculated values
- Map data to `shared/interfaces/` types at the feature boundary

### Don't

- Put business logic in route files (`app/`)
- Duplicate interfaces already defined in `shared/interfaces/`
- Import from other features directly — use `shared/` or `domain/` instead

---

## UI Rules

### Do

- Follow the industrial design system: blue primary, white cards, dark gray text
- Use generous whitespace and rounded cards
- Make every KPI drillable with evidence access
- Ensure responsive layout (desktop-first)

### Don't

- Redesign layouts without explicit approval
- Add flashy colors or decorative charts
- Hardcode application name, version, or plant info — use `shared/config/app-config.ts`

---

## Engineering Rules

### Do

- Reference engineering standards (ASME, ISO) in `domain/metadata/`
- Use units from `shared/config/units.ts`
- Evaluate KPIs against `shared/config/kpi-threshold.ts`
- Build evidence packages using `shared/evidence/` types
- Log auditable actions using `shared/audit/` types

### Don't

- Invent units or thresholds inline in code
- Ship recommendations without linked evidence
- Skip formula metadata when adding calculations

---

## Pull Request Checklist

- [ ] No changes to frozen architecture (layers, folder structure)
- [ ] No engineering formulas in React components
- [ ] No hardcoded thresholds, units, or alarm colors in UI
- [ ] New domain functions have JSDoc and type definitions
- [ ] New formulas registered in `domain/metadata/`
- [ ] Uses `shared/interfaces/` types at feature boundaries
- [ ] No visual regressions on existing pages
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] ADR created if making an architectural exception

---

## Getting Started

```bash
npm install
npm run dev
```

See `docs/getting-started.md` for full setup instructions.
