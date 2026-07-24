# Volume 14 — Engineering Visualization Model

**Standard:** DTS-1.0 · **Ticket:** APP-005A.4

---

## Purpose

Define the **architecture** of engineering visualizations derived from the Digital Twin. No graphics are required in this ticket — only the model that future dashboards, reports, and engineering tools shall follow.

---

## Visualization Types

| Diagram | Primary Source | Twin Layer | Consumer |
| --- | --- | --- | --- |
| **Process Diagram** | Volume 02 process flow | Material + energy | Operator, engineer |
| **Equipment Diagram** | Volume 03 equipment twin | Equipment nodes | Maintenance, reliability |
| **Dependency Graph** | Dependency-Graph.csv | Upstream/downstream | Engineering, RCA |
| **Heat Flow** | Combustion → steam → condensate | Energy twin | Energy manager |
| **Mass Flow** | Gas → feedwater → steam → condensate | Material twin | Process engineer |
| **Energy Flow** | Fuel input → steam output → losses | DT-GAS-*, DT-BOILER-* | Executive KPI |
| **Signal Flow** | Volume 04 signal model | EVR → twin | Instrumentation |
| **Control Flow** | Burner, FGR, pump VFD | Control dependency | Control engineer |
| **Failure Flow** | Failure-Propagation.csv | Failure chains | Reliability |
| **Knowledge Flow** | EKS → equipment context | KN-* bindings | Knowledge workflow |

---

## Process Diagram Architecture

```
Natural Gas ──→ Gas Regulator ──→ Burner ──→ Combustion
                                              ↓
Steam Header ←── Steam ←── Boiler ←── Economizer ←── Feedwater
     ↓                                              ↑
 Process                                      Deaerator ←── Condensate
     ↓                                              ↑
Condensate Return ──→ Condensate Tank ──→ Flash Tank
```

**Nodes:** 12 process stages (Volume 02)  
**Edges:** Material (solid), energy (dashed), control (dotted) — notation only

---

## Equipment Diagram Architecture

Each equipment block contains:

- Tag (BLR-001, SFT-001, GR-001)
- Twin node ID (DT-BOILER-001, etc.)
- State badge (Volume 06 operational state)
- Health indicator (Volume 10 plant state)
- Key signals (3–5 from Signal-Matrix.csv)

**Layout hierarchy:** Plant → Area → System → Equipment → Component

---

## Dependency Graph Architecture

Directed acyclic graph (DAG) with edge types from Volume 05:

| Edge Type | Color Code (future UI) | Example |
| --- | --- | --- |
| Material | Blue | Softener → Feedwater |
| Energy | Red | Burner → Steam |
| Control | Green | FGR damper → O2 |
| Instrumentation | Yellow | Gas totalizer → Fuel twin |
| Failure | Orange | Scaling → Stack temp |
| Business | Purple | Fuel → Executive KPI |

Export: [Dependency-Graph.csv](./Dependency-Graph.csv)

---

## Heat Flow Architecture

```
Fuel Energy In (GAS.METER.TOTALIZER.VB × CV)
  ↓ Combustion efficiency
Heat to Steam (BLR.STEAM.FLOW × enthalpy)
  ↓ Losses
Stack Loss (BLR.STACK.TEMP)
Economizer Recovery (ECON.* ΔT)
Radiation / Unaccounted (estimated)
```

**Formulas:** FMT-GAS-001, FMT-BLR-001, FMT-DSC-FWD-006

---

## Mass Flow Architecture

```
Gas (Nm³/h) → Combustion → Flue gas
Feedwater (m³/h) → Boiler → Steam (TPH)
Steam → Process → Condensate return
Make-up (MUT-001 virtual) → Softener → DA
```

**Philosophy:** Main water meter estimated; gas totalizer measured at patrol checkpoint.

---

## Signal Flow Architecture

```
PLC/SCADA → EVR binding → Engineering variable
Operator patrol → Mission item → Snapshot
Laboratory → Hardness → Water twin
Calculated → Formula registry → Twin refresh
Virtual → Virtual-Instruments.csv → Confidence cap
```

Single source per variable (Volume 04 rule).

---

## Control Flow Architecture

| Control Loop | Sensor | Actuator | Twin Node |
| --- | --- | --- | --- |
| Combustion O2 | BLR-001.O2 | FGR damper | DT-BOILER-001 |
| Feedwater level | BLR-001.LEVEL | FWP VFD | DT-PUMP-001 |
| Gas pressure | GREG.OUT.PRESS | Regulator | DT-GAS-001 |
| DA pressure | DA.PRESS | DA vent | DT-WATER-002 |

---

## Failure Flow Architecture

Each chain in Failure-Propagation.csv renders as a left-to-right cascade:

```
Root Cause → Primary Effect → Secondary Effect → Tertiary Effect → Business Impact
```

Example: Softener → Feedwater quality → Scaling → Stack temp → Fuel → Executive KPI

---

## Knowledge Flow Architecture

```
Observation → Engineering Context (Volume 09)
  ↓
Knowledge lookup (EKS KN-*)
  ↓
Formula evaluation (EFS FMT-*)
  ↓
Twin node update
  ↓
Dashboard / Report / Executive
```

---

## Implemented Visualization Surfaces (Reference Only)

| Surface | Path | Twin Binding |
| --- | --- | --- |
| Live Dashboard | `features/live-dashboard/` | Plant state widgets |
| Executive Dashboard | `features/executive-dashboard/` | KPI scorecard |
| Mission Control | `features/mission-control/` | Patrol progress |
| Digital Twin UI | `features/digital-twin/` | Twin node cards |
| Plant Model | `shared/plant-model/` | EDPM topology |

No modification in APP-005A.4 — architecture documentation only.
