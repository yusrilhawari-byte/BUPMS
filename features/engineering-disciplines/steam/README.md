# Steam Intelligence

**Ticket:** BUPMS-021  
**Status:** Production-ready — permanent third engineering discipline  
**Template:** Reference implementation for Water Treatment, Energy, and Emission disciplines

## Folder Structure

```
features/engineering-disciplines/steam/
├── index.ts, types.ts, metadata.ts, registry.ts
├── capability-runner.ts, normalizer.ts, scoring.ts
├── correlation.ts, signals.ts, confidence.ts
├── business-impact.ts, executive-summary.ts, recommendation.ts
├── evidence.ts, readiness.ts
├── map-to-health.ts, map-to-dashboard.ts
├── map-to-workspace.ts, map-to-drawer.ts
├── README.md
└── capabilities/ (8 × 10 files each)
```

## Capabilities

| Capability | Index |
| --- | --- |
| steam-production | Steam Production Index |
| steam-pressure | Steam Pressure Stability |
| steam-temperature | Steam Temperature Stability |
| steam-quality | Steam Quality Index |
| steam-header | Steam Header Performance |
| steam-distribution | Steam Distribution Index |
| steam-demand | Steam Demand Matching |
| flash-tank-performance | Flash Tank Recovery Index |

## Pipeline

```
Run Capabilities → Normalize → Score → Correlation → Signals → Evidence → Business Impact → Recommendation → Executive Summary → Confidence → SteamIntelligenceResult
```

## Boiler Health Integration

Combustion (0.4) + Feedwater (0.3) + Steam (0.3) — registration only.

## Usage

```typescript
import { runSteamIntelligence } from "@/features/engineering-disciplines/steam";

const result = runSteamIntelligence({
  plantId: "plant-boiler-house-001",
  areaId: "steam-system",
  boilerId: "BLR-B-002",
  equipmentId: "BLR-B-002",
});
```
