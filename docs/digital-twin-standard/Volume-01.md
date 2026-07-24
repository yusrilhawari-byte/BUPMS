# Volume 01 — Plant Topology Standard

**Standard:** DTS-1.0 · **Export:** [Plant-Topology.csv](./Plant-Topology.csv)

---

## Hierarchy Model

```
Company (BUPMS Utility Operations)
  └── Plant (Plant A — Utility Boiler House) [plant-a-utility]
        └── Area (Boiler House) [area-boiler-house]
              ├── Utility: Boiler House [utility-boiler-house]
              ├── Utility: Steam Header [utility-steam-header]
              └── Utility: Water Treatment [utility-water-treatment]
                    ├── System: Boiler Generation [system-boiler-1]
                    │     ├── Subsystem: Combustion
                    │     ├── Equipment: BLR-001, BLR-002, BLR-003
                    │     ├── Equipment: ECON-001, GR-001
                    │     └── Components: Burners, Stacks
                    ├── System: Steam Distribution [system-steam-distribution]
                    │     └── Equipment: SH-001, Flash Tank
                    └── Subsystems: Feedwater, Water Treatment
                          └── Equipment: FWP, SFT, DA, MUT, CT
                                └── Measurement Points → EVR Variables
```

---

## ID Registry

| Level | ID Pattern | Example |
| --- | --- | --- |
| Company | `company-*` | company-bupms-001 |
| Plant | `plant-*` | plant-a-utility |
| Area | `area-*` | area-boiler-house |
| Utility | `utility-*` | utility-boiler-house |
| System | `system-*` | system-boiler-1 |
| Subsystem | `subsystem-*` | subsystem-combustion |
| Equipment | `eq-*` | eq-boiler-001 |
| Component | `comp-*` | comp-burner-blr1 |
| Measurement | `mp-*` | mp-gas-totalizer |

---

## Dual Plant ID Reconciliation

| ID | Used By | DTS Role |
| --- | --- | --- |
| `plant-a-utility` | Master-data, EVR, gas config | **Canonical operational ID** |
| `plant-boiler-house-001` | EDPM, digital-twin demo | **Alias** (TOP-032) |

---

## Patrol Route Mapping (Topology → Checkpoint)

| Seq | Checkpoint | Topology Equipment ID |
| --- | --- | --- |
| 1 | Boiler #1 | eq-boiler-001 |
| 2 | Boiler #2 | eq-boiler-002 |
| 3 | Boiler #3 | eq-boiler-003 |
| 4 | Economizer | eq-economizer-001 |
| 5 | Feedwater Pump | eq-feedwater-pump-001 |
| 6 | Softener | eq-softener-001 |
| 7 | Deaerator | eq-deaerator-001 |
| 8 | Steam Header | eq-steam-header-001 |
| 9 | Gas Regulator | eq-gas-regulator-001 |

Full export: [Plant-Topology.csv](./Plant-Topology.csv) — 32 nodes
