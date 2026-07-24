# BUPMS Architecture

## Architecture Freeze

**Status: FROZEN** — BUPMS-004B-R3 (Final Foundation Revision)

The core architecture is locked until Version 1.0 is complete. No structural changes, layer additions, or folder reorganization without an ADR and explicit approval. Feature development proceeds within this foundation.

See `docs/ADR/` for architectural decision records and `CONTRIBUTING.md` for development rules.

## Overview

BUPMS follows a **layered, feature-driven architecture** on Next.js App Router. Engineering calculations live in `domain/`, UI in `features/` and `components/`, contracts in `shared/interfaces/`, and configuration in `shared/config/`.

## Layer Model

```
┌─────────────────────────────────────────┐
│              UI Layer                   │
│  app/ · components/                     │
└──────────────────┬──────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│           Feature Layer                 │
│  features/                              │
└──────────────────┬──────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│           Domain Layer                  │
│  domain/ · domain/metadata/             │
└──────────────────┬──────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│            Data Layer                   │
│  features/*/data/ · shared/interfaces/  │
└──────────────────┬──────────────────────┘
                   ↓
┌─────────────────────────────────────────┐
│       Infrastructure Layer            │
│  lib/ · prisma/ · database/             │
└─────────────────────────────────────────┘
```

### Layer Responsibilities

| Layer | Location | Responsibility |
| --- | --- | --- |
| **UI** | `app/`, `components/` | Rendering, layout, user interaction |
| **Feature** | `features/` | Compose UI, wire data to views |
| **Domain** | `domain/`, `domain/metadata/` | Engineering formulas, formula metadata |
| **Data** | `features/*/data/`, `shared/interfaces/` | Datasets, type contracts |
| **Infrastructure** | `lib/`, `prisma/`, `database/` | Auth, ORM, external services |

**Dependency rule:** layers may only depend downward.

## Folder Structure

```
app/                    Routes and page composition
components/             Shared UI and layout primitives
features/               Feature modules
domain/                 Engineering calculations
  metadata/             Formula references, standards, KPI definitions
shared/
  interfaces/           Cross-module TypeScript contracts
  config/               Units, thresholds, alarms, app config
  evidence/             Evidence package types
  audit/                Audit trail types
  export/               PDF, Excel, CSV export architecture
lib/                    Infrastructure
docs/ADR/               Architecture Decision Records
```

## Shared Configuration

| File | Purpose |
| --- | --- |
| `shared/config/units.ts` | Engineering unit dictionary |
| `shared/config/kpi-threshold.ts` | KPI target, warning, critical levels |
| `shared/config/alarm-priority.ts` | Alarm priority colors and escalation |
| `shared/config/app-config.ts` | Application identity and system settings |

## Domain Layer

```
domain/
  boiler/ · water-treatment/ · combustion/ · energy/ · common/
  metadata/
    formula-reference.ts    Formula names, variables, standards
    engineering-standard.ts ASME, ISO references
    kpi-definition.ts       KPI metadata linking formulas to thresholds
```

## Export, Evidence, and Audit

| Module | Purpose |
| --- | --- |
| `shared/export/` | PDF, Excel, CSV export pipeline (Dashboard → Domain → Formatter → Exporter) |
| `shared/evidence/` | Evidence package types for traceable engineering decisions |
| `shared/audit/` | Audit trail types for user action logging |

## Future API Integration

```
API Route → Service Layer → Domain Layer → Data Layer → Prisma → SQLite
```

1. Replace static `*-data.ts` with async fetch functions
2. Pass raw readings to `domain/` for calculated KPIs
3. Map results to `shared/interfaces/` types
4. UI components remain unchanged

## Design Principles

1. **Decision first** — KPIs and evidence drive the layout
2. **Evidence always available** — every KPI is backed by traceable data
3. **Domain purity** — engineering formulas live only in `domain/`
4. **Configuration centralization** — thresholds, units, alarms in `shared/config/`
5. **Architecture freeze** — no structural changes until v1.0

## Current Modules

Auth, Dashboard (Mission Control), Process Flow, Domain Layer (scaffolded), Shared Config, Evidence/Audit/Export (foundation).

## Planned Modules

Boiler Workspace, Water Treatment, Combustion, Reports, JARVIS Engine, Database layer, PDF Report Generator.

## References

- `CONTRIBUTING.md` — Developer guidelines
- `docs/ADR/ADR-001.md` — Project Philosophy
- `docs/ADR/ADR-002.md` — Feature-Driven Architecture
- `docs/ADR/ADR-003.md` — Shared Domain Layer
- `docs/ADR/ADR-004.md` — Evidence First Philosophy
- `docs/ADR/ADR-005.md` — Decision First Dashboard
