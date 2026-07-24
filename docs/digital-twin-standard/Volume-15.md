# Volume 15 — Future Expansion

**Standard:** DTS-1.0 · **Ticket:** APP-005A.4

---

## Purpose

Document planned extensions to the Plant A Digital Twin beyond the current boiler house scope. These nodes are **not implemented** in BUPMS-2026-RC1 but are reserved in the twin architecture for enterprise expansion.

---

## Expansion Roadmap

| Future System | Twin Category | Parent Node | Priority |
| --- | --- | --- | --- |
| **Chiller** | HVAC | area-utility-plant | Phase 2 |
| **Cooling Tower** | HVAC | area-utility-plant | Phase 2 |
| **Air Compressor** | Utility | area-utility-plant | Phase 2 |
| **HVAC** | Building services | area-utility-plant | Phase 3 |
| **Thermal Oil Heater** | Process heat | area-process | Phase 3 |
| **Power Meter** | Electrical | plant-a-utility | Phase 2 |
| **Solar PV** | Renewable | plant-a-utility | Phase 4 |
| **Water Plant** | Water treatment | area-water-plant | Phase 2 |
| **Waste Heat Recovery** | Energy recovery | eq-economizer-001 | Phase 3 |

---

## Reserved Topology IDs

Future nodes shall follow DTS hierarchy (Volume 01):

```
TOP-FUT-001  Company (existing)
TOP-FUT-002  Plant A (existing)
TOP-FUT-003  Area — Cooling / HVAC (reserved)
TOP-FUT-004  System — Chiller Plant (reserved)
TOP-FUT-005  System — Compressed Air (reserved)
TOP-FUT-006  System — Electrical Distribution (reserved)
TOP-FUT-007  System — Solar Generation (reserved)
TOP-FUT-008  System — Raw Water Treatment (reserved)
TOP-FUT-009  System — WHR Loop (reserved)
```

---

## Integration Points with Current Twin

| Current Twin Node | Future Connection | Dependency Type |
| --- | --- | --- |
| DT-STEAM-001 (Steam Header) | Process loads (chiller, HVAC) | Material + energy |
| DT-GAS-002 (Fuel Consumption) | Power meter (electrical backup) | Energy |
| DT-WATER-001 (Softener) | Water plant (raw water supply) | Material |
| DT-EQUIP-001 (Economizer) | WHR loop | Energy recovery |
| DT-PLANT-001 (Plant Root) | Enterprise twin aggregator | Business |

---

## Future Enterprise Twin Architecture

```
Plant A Boiler House (DTS-1.0 — FROZEN)
  ├── Chiller Plant (DTS-2.0 — planned)
  ├── Compressed Air (DTS-2.0 — planned)
  ├── Electrical (DTS-2.0 — planned)
  ├── Water Plant (DTS-2.0 — planned)
  └── Solar (DTS-3.0 — planned)
        ↓
Enterprise Digital Twin (DTS-ENTERPRISE — future)
  ↓
Corporate Executive Dashboard
```

---

## Expansion Requirements (When Implemented)

Each future system shall provide before twin registration:

1. Equipment registry entry (Equipment-Registry.csv pattern)
2. EVR variable bindings (Signal-Matrix.csv pattern)
3. Process flow stage (Volume 02 extension)
4. Twin node(s) with confidence profile
5. Failure propagation chain(s)
6. Knowledge objects (EKS registration)
7. Formula bindings (EFS registration)
8. Governance record (Twin-Governance.csv pattern)

---

## Out of Scope (APP-005A.4)

- No runtime seed changes
- No EDPM modifications
- No dashboard widgets
- No formula or knowledge registry updates

APP-005A.5 and subsequent tickets may implement individual expansion items per engineering approval.
