# Volume 09 — Engineering Context Model

**Standard:** DTS-1.0 · **Ticket:** APP-005A.4

---

## Context Dimensions

Every observation in BUPMS shall carry:

| Dimension | Source | Example |
| --- | --- | --- |
| **Plant** | Session / master-data | plant-a-utility |
| **Area** | Master-data | area-boiler-house |
| **Equipment** | Route / EVR | eq-boiler-001 |
| **Component** | EDPM / twin | comp-burner-blr1 |
| **Checkpoint** | Inspection route | checkpoint seq 1 |
| **Mission** | Production logsheet | mission-{id} |
| **Shift** | Shift mapper | Day / Night / A/B/C |
| **Operator** | Auth / session | auth-role-operator |
| **Route** | Route template | boiler-house-default |
| **Engineering Discipline** | EVR | combustion, water-treatment |
| **Knowledge** | EKS | KN-KB-PA-GAS-001 |
| **Formula** | EFS | FMT-GAS-001 |
| **Rule** | Rule engine | COMB-XS-AIR |
| **Twin Node** | Digital twin | DT-GAS-002 |

---

## Context Flow (Production Logsheet)

```
Operator selects route (boiler-house-default)
  ↓
Checkpoint activated (equipment binding)
  ↓
Mission loaded (EVR items for equipment)
  ↓
Observation submitted (value + context)
  ↓
Engineering snapshot (full context attach)
  ↓
Twin refresh (state-sync.engine — architecture)
```

---

## Implemented Context Sources

| Module | Context Provided |
| --- | --- |
| `production-logsheet/` | Route, checkpoint, mission, shift |
| `engineering-session/` | Plant, operator, shift |
| `engineering-observation/` | Equipment, discipline |
| `engineering-snapshot/` | Full engineering attach |
| `shared/plant-model/` | EngineeringContext (upstream/downstream) |
| `digital-twin/` | Twin node, synchronized state |

---

## EngineeringContext (EDPM)

```typescript
requestEngineeringContextByEquipmentId("eq-boiler-001")
// → currentAsset, upstreamAssets, downstreamAssets, relatedCapabilities
```

Maps to DTS dependency graph (Volume 05).
