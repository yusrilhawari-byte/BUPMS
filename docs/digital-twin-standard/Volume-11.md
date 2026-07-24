# Volume 11 — Twin Synchronization Model

**Standard:** DTS-1.0 · **Ticket:** APP-005A.4

---

## Synchronization Architecture (Documentation Only)

```
Physical Plant (Plant A Boiler House)
    ↓
Observation (patrol / SCADA / lab)
    ↓
Engineering Snapshot (context + values)
    ↓
Execution (calculation / rule / gas engine)
    ↓
Twin Refresh (state-sync.engine)
    ↓
Dashboard (live-dashboard / mission-control)
    ↓
Executive (executive-dashboard / fleet)
```

---

## Sync Triggers (Architectural)

| Trigger | Source | Twin Update |
| --- | --- | --- |
| Operator submit | Production logsheet | Equipment + fuel twin |
| SCADA ingest | Future backend | Continuous twin |
| Rule evaluation | engineering-rule | Status/health |
| Discipline run | engineering-disciplines | Health indices |
| Plant state build | engineering-plant-state | Full plant twin |

---

## Freshness Model

From `digital-twin/constants/twin-config.ts`:

- **TWIN_FRESHNESS_THRESHOLD_MS:** 300,000 (5 min)
- **Integrity weights:** equipment 35%, topology 25%, relationships 20%, sync 20%

---

## No Implementation Rule

This volume defines architecture only. No changes to:

- `state-sync.engine.ts`
- `digital-twin.service.ts`
- Dashboard refresh logic

APP-005A.5 may implement sync alignment.
