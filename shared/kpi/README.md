# Engineering KPI Registry

**Sprint:** BACKLOG-008  
**Status:** Foundation — registry and contracts only  
**Purpose:** Single source of truth for all engineering KPI definitions across BUPMS

## Why This Exists

Every engineering discipline, dashboard, reporting engine, benchmarking engine, ranking engine, historian, AI engine, and audit module must use **exactly the same KPI definition**. This module centralizes that contract without performing calculations or modifying existing architecture.

## Module Structure

```
shared/kpi/
├── types.ts           # EngineeringKPI interface and core types
├── categories.ts      # 13 KPI categories
├── benchmark.ts       # Benchmark band metadata (Excellent → Critical)
├── units.ts           # Centralized unit registry
├── metadata.ts        # Platform capability flags per KPI
├── engineering-kpis.ts # Combustion, feedwater, steam, water treatment KPIs
├── business-kpis.ts   # Health index and business/economics KPIs
├── registry.ts        # Central registry and query API
├── index.ts           # Public exports
└── README.md
```

## EngineeringKPI Contract

Every registered KPI contains:

| Field | Purpose |
| --- | --- |
| `id` | Unique identifier (matches capability IDs where applicable) |
| `title` | Human-readable name |
| `description` | Engineering meaning |
| `discipline` | Owning discipline |
| `category` | KPI category (Efficiency, Steam, Fuel, etc.) |
| `unit` | Registered unit symbol |
| `direction` | higher-is-better / lower-is-better / target-band |
| `engineeringImportance` | Engineering prioritization |
| `businessImportance` | Business prioritization |
| `benchmarkAvailable` | Whether benchmark bands exist |
| `trendAvailable` | Whether trend analysis applies |
| `historianReady` | Historian integration contract |
| `aiReady` | AI engine consumption contract |
| `dashboardVisible` | Mission Control visibility |
| `workspaceVisible` | Boiler Workspace visibility |
| `reportVisible` | Reporting engine visibility |
| `evidenceVisible` | Evidence Drawer visibility |
| `benchmark` | Optional band metadata (no calculations) |
| `capabilities` | formulaTrace, historian, forecast, digitalTwin, report, ranking |

## Registered KPIs (37 total)

### Combustion (10)
Boiler Efficiency, Specific Gas, Combustion Efficiency, Excess Air, Oxygen, CO, CO₂, Flue Gas Loss, Stack Loss, Burner Performance

### Feedwater (9)
Feedwater Performance, Feedwater Temperature, Feedwater Flow, Feedwater Pressure, Pump Health, Economizer Performance, Deaerator Health, Condensate Return, Makeup Water

### Steam (8)
Steam Production, Steam Pressure, Steam Temperature, Steam Quality, Steam Header Health, Steam Distribution, Steam Demand, Flash Tank Performance

### Water Treatment (2)
Softener Health, Blowdown Rate

### Health Index (3)
Overall Boiler Health, Discipline Score, Engineering Confidence

### Business (5)
Business Impact, Fuel Cost Impact, Steam Cost Impact, Water Cost Impact, Potential Saving

## Usage

```typescript
import {
  getKpiById,
  getDashboardKpis,
  getKpisByDiscipline,
  ENGINEERING_KPI_REGISTRY,
} from "@/shared/kpi";

const sgc = getKpiById("specific-gas");
const dashboardKpis = getDashboardKpis();
const steamKpis = getKpisByDiscipline("steam");
```

## Future Consumers

| Consumer | Registry Usage |
| --- | --- |
| **Dashboard** | `getDashboardKpis()`, visibility flags |
| **Reporting** | `getReportKpis()`, unit and benchmark metadata |
| **Ranking** | `getRankingKpis()`, importance and direction |
| **Benchmark** | `getKpisWithBenchmarks()`, band descriptions |
| **Audit** | Full registry, evidence visibility |
| **AI** | `getAiReadyKpis()`, capability flags |
| **Historian** | `getHistorianReadyKpis()`, unit symbols |
| **Digital Twin** | `capabilities.digitalTwinSupported` |
| **Forecast** | `capabilities.forecastSupported`, trend flags |

## Design Principles

- **No calculations** — metadata and contracts only
- **No UI** — no components or layouts
- **No architecture redesign** — standalone `shared/kpi/` module
- **Generic** — multi-plant ready via `applicableEquipment`
- **Alias support** — legacy IDs (e.g. `fuel-per-ton` → `specific-gas`)
- **Extensible** — add KPIs to discipline arrays; registry auto-composes

## Extension

To register a new KPI:

1. Add entry to the appropriate array in `engineering-kpis.ts` or `business-kpis.ts`
2. Registry in `registry.ts` composes automatically
3. No changes to discipline engines, UI, or scoring required
