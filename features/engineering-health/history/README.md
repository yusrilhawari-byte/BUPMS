# Health Timeline & Forecast Foundation

**Status:** Executive Intelligence Enhancement — BUPMS-019A  
**Purpose:** Permanent timeline and forecast contract for BUPMS

## Timeline Philosophy

Health Timeline extends the Boiler Health Index with **historical context** — consuming `BoilerHealthResult` only, never recalculating engineering formulas or health scores.

```
BoilerHealthResult
        ↓
Health History → Timeline → Trend → Forecast → Anomalies
        ↓
Mission Control / Workspace / Evidence
```

## Forecast Philosophy

- **Deterministic** — uses historical trend only, no machine learning
- **Replaceable** — `ForecastEngine` interface allows AI forecast to swap `forecast.ts` without consumer changes
- **Rule-based anomalies** — sudden drop, recovery, repeated warning, oscillation

## Supported Timeline Ranges

| Range | Window |
| --- | --- |
| Current | Latest entry |
| 24 Hours | 24h |
| 7 Days | 168h |
| 30 Days | 720h |
| 90 Days | 2160h |
| Custom | User-defined start/end |

## Trend Directions

Stable · Improving · Declining · Rapid Decline · Recovered · Unknown

## Forecast Horizons

Tomorrow · 7 Days · 30 Days

## Future AI Forecast

```typescript
import type { ForecastEngine } from "@/features/engineering-health/history";

class AiForecastEngine implements ForecastEngine {
  readonly engineId = "ai-forecast-v1";
  forecast(history, currentScore) { /* AI model */ }
}

runBoilerHealthTimeline(health, {}, new AiForecastEngine());
```

No consumer changes required.

## Usage

```typescript
import { runBoilerHealthIndex } from "@/features/engineering-health/boiler-health";
import { runBoilerHealthTimeline } from "@/features/engineering-health/history";

const health = runBoilerHealthIndex({ equipmentId: "BLR-B-002" });
const timeline = runBoilerHealthTimeline(health, { range: "7-days" });
```
