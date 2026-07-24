# Volume 07 — Formula Dependency Graph

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2  
**Export:** [Formula-Dependency-Matrix.csv](./Formula-Dependency-Matrix.csv)

---

## Purpose

Document upstream and downstream dependencies between formulas, instruments, and engineering outputs.

---

## Primary Dependency Chains

### Chain 1 — Gas Measurement to Executive KPI

```mermaid
flowchart TD
    A[GAS.METER.TOTALIZER.VB] --> B[FMT-GAS-001 Gas Usage]
    B --> C[FMT-GAS-002 Average Flow]
    B --> D[FMT-GAS-007 Fuel Energy]
    C --> E[FMT-GAS-005 Nm3 Flow]
    D --> F[FMT-BLR-001 Boiler Efficiency]
    B --> G[FMT-GAS-008 SFC]
    F --> H[FMT-HLT-001 Boiler Health]
    G --> H
    H --> I[Executive KPI]
```

### Chain 2 — Feedwater to Fuel Saving

```mermaid
flowchart TD
    A[BLR.FW.TEMP Feedwater Temperature] --> B[FMT-DSC-FWD-006 Economizer Index]
    B --> C[FMT-DSC-FWD-001 Feedwater Performance]
    C --> D[FMT-DSC-SCR-003 Feedwater Discipline Score]
    D --> E[FMT-HLT-001 Boiler Health]
    E --> F[Business Impact / ROI Engine]
```

### Chain 3 — Water Treatment to Blowdown Optimization

```mermaid
flowchart TD
    A[BLR.WQ.COND Conductivity] --> B[FMT-WTR-001 CoC]
    B --> C[FMT-DSC-WTR-004 CoC Index]
    C --> D[FMT-DSC-WTR-003 Blowdown Optimization]
    D --> E[Recommendation Engine]
    E --> F[Action Center]
```

### Chain 4 — Combustion to Emissions

```mermaid
flowchart TD
    A[BLR.O2] --> B[FMT-DSC-CMB-007 Excess Air O2 Method]
    B --> C[FMT-DSC-CMB-008 Combustion Efficiency]
    C --> D[FMT-DSC-SCR-001 Combustion Discipline]
    A --> E[FMT-DSC-CMB-004 CO Deviation]
    D --> F[FMT-HLT-001 Boiler Health]
```

---

## Dependency Matrix (Selected)

| Formula | Upstream | Downstream |
| --- | --- | --- |
| FMT-GAS-001 | GAS.METER.TOTALIZER.VB | FMT-GAS-002, FMT-GAS-007, FMT-ENR-002 |
| FMT-GAS-007 | FMT-GAS-001, HHV config | FMT-BLR-001, FMT-ENR-005 |
| FMT-BLR-001 | FMT-GAS-007, steam enthalpy | FMT-HLT-001, FMT-CAP-001 |
| FMT-WTR-001 | Conductivity measurements | FMT-DSC-WTR-004, FMT-WTR-002 |
| FMT-HLT-001 | FMT-DSC-SCR-001..004 | Executive Dashboard, Fleet Intelligence |
| FMT-DSC-SCR-* | FMT-DSC-* capability indices | FMT-HLT-001 |

---

## Circular Dependency Prohibition

No formula may depend circularly on its own output. Detected potential cycles:

- Boiler Efficiency ↔ Fuel Energy: **resolved** — fuel energy computed independently from totalizer
- CoC ↔ Blowdown Rate: **resolved** — CoC uses conductivity only; blowdown is separate input

---

## Instrument-to-Formula Entry Points

| Instrument / EVR | First Formula |
| --- | --- |
| GAS.METER.TOTALIZER.VB | FMT-GAS-001 |
| BLR.STEAM.FLOW | FMT-BLR-002, FMT-GAS-008 |
| BLR.O2 | FMT-DSC-CMB-007 |
| BLR.WQ.COND | FMT-WTR-001 |
| BLR.STACK.TEMP | FMT-HTL-001, FMT-DSC-CMB-002 |
| SFT.HARDNESS | FMT-DSC-WTR-007 |

---

## Full Dependency Export

[Formula-Dependency-Matrix.csv](./Formula-Dependency-Matrix.csv)
