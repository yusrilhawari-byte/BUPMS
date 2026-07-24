# Volume 05 — Engineering Dependency Graph

**Standard:** DTS-1.0 · **Export:** [Dependency-Graph.csv](./Dependency-Graph.csv)

---

## Dependency Types

| Type | Description | Example |
| --- | --- | --- |
| Material | Mass/energy flow | Gas → Boiler |
| Energy | Heat transfer | Flue gas → Economizer |
| Control | Setpoint/feedback | O2 → AFR damper |
| Instrumentation | Signal → formula | Totalizer → FMT-GAS-001 |
| Failure | Propagation path | Softener → Scaling |
| Business | KPI impact | Efficiency → Executive |

---

## Upstream / Downstream (Key Equipment)

### Gas Regulator (GR-001)

| Direction | Node |
| --- | --- |
| Upstream | Utility gas main |
| Downstream | BLR-001/002/003 burners, FMT-GAS-001 |

### Softener (SFT-001)

| Direction | Node |
| --- | --- |
| Upstream | Raw makeup water |
| Downstream | MUT-001, DA-001, boiler feedwater quality |

### Boiler #1 (BLR-001)

| Direction | Node |
| --- | --- |
| Upstream | GR-001 (fuel), FWP-001 (FW), ECON-001 (heat) |
| Downstream | SH-001 (steam), STK-001 (flue gas) |

---

## Cross-Standard Links

| Dependency | Formula (EFS) | Knowledge (EKS) |
| --- | --- | --- |
| Totalizer → Gas usage | FMT-GAS-001 | KN-KB-PA-GAS-001 |
| O2 → Excess air | FMT-DSC-CMB-007 | KN-VIR-005 |
| Conductivity → CoC | FMT-WTR-001 | KN-WTR-001 |
| Efficiency → Executive | FMT-BLR-001 | KN-HLT-001 |

Full export: [Dependency-Graph.csv](./Dependency-Graph.csv)
