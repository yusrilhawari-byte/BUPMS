# Volume 08 — Failure Propagation Model

**Standard:** DTS-1.0 · **Export:** [Failure-Propagation.csv](./Failure-Propagation.csv)

---

## Chain 1 — Softener Failure → Executive KPI

```
Softener Failure
  ↓ Feedwater Quality
Scaling
  ↓ Heat Transfer Reduction
Stack Temperature Rise
  ↓ Fuel Consumption Increase
Executive KPI Impact
```

**Knowledge:** KN-FM-Softener Failure · **Twin:** DT-WATER-001 → DT-BOILER-*

---

## Chain 2 — Economizer Fouling → Business Cost

```
Economizer Fouling
  ↓ Heat Recovery Loss
Stack Temperature Rise
  ↓ Fuel Increase
Efficiency Reduction
  ↓ Business Cost
```

**Formula:** FMT-DSC-FWD-006 · **Recommendation:** REC-ECO-CLEAN

---

## Chain 3 — Gas Measurement Error → Wrong KPI

```
Totalizer Rollover / Entry Error
  ↓ False Gas Usage
SFC Error
  ↓ Wrong Rule Trigger
Wrong Recommendation
  ↓ Business Decision Error
```

**Validation:** APP-004I suite · **Twin:** DT-GAS-002

---

## Chain 4 — Burner Hunting → Emissions + Cost

```
Burner Hunting
  ↓ Combustion Instability
O2 Deviation
  ↓ Fuel Waste + Emissions
Business Cost
```

---

## Chain 5 — Condensate Loss → Fuel Increase

```
Steam Trap Failure
  ↓ Condensate Loss
Feedwater Temperature Drop
  ↓ Fuel Increase
Efficiency Loss
```

**Reasoning graph:** chain-condensate-production-cost (implemented)

---

## Major Equipment Failure Chains

| Equipment | Initiating Failure | Final Impact |
| --- | --- | --- |
| BLR-001/002/003 | Tube scaling, low water | Safety / production |
| GR-001 | Regulator fault, leak | Safety / fuel KPI |
| SFT-001 | Resin exhaustion | Scaling / efficiency |
| FWP-001 | Cavitation | Drum level / trip |
| SH-001 | Steam leak | Production / cost |
| DA-001 | Tray failure | O2 corrosion |

Full export: [Failure-Propagation.csv](./Failure-Propagation.csv) — 10 documented chains
