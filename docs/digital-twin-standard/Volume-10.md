# Volume 10 — Plant State Model

**Standard:** DTS-1.0 · **Ticket:** APP-005A.4

---

## Aggregate Plant States

| State | Description | UI Mapping |
| --- | --- | --- |
| **Healthy** | All critical equipment NORMAL | Green |
| **Warning** | One or more WARNING | Amber |
| **Alarm** | Threshold exceeded | Orange |
| **Critical** | Safety or CRITICAL status | Red |
| **Unavailable** | Missing data / offline | Grey |
| **Maintenance** | Planned outage | Blue |
| **Offline** | Not operating | Grey |
| **Prediction** | Degradation forecast active | Purple |
| **Recovery** | Returning to normal | Cyan |

---

## State Aggregation Hierarchy

```
Component State (burner, pump)
  ↓
Equipment State (boiler, softener)
  ↓
Subsystem State (combustion, feedwater)
  ↓
System State (boiler generation, steam)
  ↓
Plant State (Plant A health)
  ↓
Fleet/Executive State (demo RC1)
```

---

## Implemented State Engines

| Engine | Path | Role |
| --- | --- | --- |
| Plant State Service | `engineering-plant-state/` | Component aggregates |
| Twin Health Engine | `digital-twin/health/` | Twin node health |
| Twin State Sync | `digital-twin/sync/` | Mirror plant → twin |
| Boiler Health | `engineering-health/boiler-health/` | Discipline composite |
| Live Dashboard | `live-dashboard/` | Widget display |
| Executive Dashboard | `executive-dashboard/` | Scorecard |

---

## TwinSynchronizedState Fields

```typescript
{ status, health, confidence, recommendation, prediction, decision, optimization }
```

Architecture only — no modification in APP-005A.4.
