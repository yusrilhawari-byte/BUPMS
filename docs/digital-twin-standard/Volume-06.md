# Volume 06 — Operational State Model

**Standard:** DTS-1.0 · **Export:** [Plant-State.csv](./Plant-State.csv)

---

## States (Every Equipment)

| State | Description |
| --- | --- |
| **Normal** | Steady operation within limits |
| **Startup** | Light-off through stable steam |
| **Shutdown** | Controlled depressurization |
| **Warm Standby** | Pressurized, ready to fire |
| **Cold Standby** | Depressurized, preserved |
| **Maintenance** | Out of service for PM/repair |
| **Trip** | Safety interlock activated |
| **Lockout** | LOTO applied |
| **Manual** | Manual control mode |
| **Automatic** | Automatic/ cascade control |
| **Emergency** | Emergency shutdown active |

---

## Plant State Mapping (Code)

`features/engineering-plant-state/types/plant-state.types.ts`:

| DTS State | PlantComponentStatus |
| --- | --- |
| Normal | NORMAL |
| Warning condition | WARNING |
| Trip/Alarm | CRITICAL |
| Cold/Warm Standby | STANDBY |
| Maintenance/Shutdown | OFFLINE |

---

## Equipment State Examples

| Equipment | Current Seed Status | Default DTS State |
| --- | --- | --- |
| BLR-001/002/003 | operational | Normal |
| FWP-001 | standby | Warm Standby |
| GR-001 | operational | Normal |
| SFT-001 | operational | Normal |

---

## State Transitions (Architecture)

```
Cold Standby → Startup → Normal ↔ Load changes
Normal → Shutdown → Cold Standby
Normal → Trip → Lockout → Maintenance → Startup
Normal → Warm Standby (banking)
```

No runtime implementation in this ticket — architecture only.
