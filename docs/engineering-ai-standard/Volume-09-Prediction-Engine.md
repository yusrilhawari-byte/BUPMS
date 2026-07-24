# Volume 09 — Prediction Engine

**Standard:** EAS-1.0 · **Ticket:** APP-005A.5

---

## Prediction Engine Architecture

Source: `features/engineering-prediction/` — 15 prediction templates.

Each prediction includes:

- Model type (DEGRADATION_RATE, SLOPE, THRESHOLD_CROSSING, MOVING_AVERAGE)
- Base probability and confidence
- Prediction window (1–12 months)
- Degradation rate per month
- Base impact loss and saving if prevented
- Related rules, assets, and knowledge codes

---

## Prediction Models

| Model | Use Case | Confidence Basis |
| --- | --- | --- |
| **DEGRADATION_RATE** | Progressive efficiency loss | Trend slope × time |
| **SLOPE** | Fouling / stack temperature rise | Linear regression |
| **THRESHOLD_CROSSING** | Safety margin erosion | Distance to threshold |
| **MOVING_AVERAGE** | Steam loss escalation | Rolling average deviation |

---

## Prediction Registry (15)

| Code | Title | Window | Risk | Impact Loss |
| --- | --- | --- | --- | ---: |
| PRD-CMB-DEG | Combustion Efficiency Degradation | 6 months | HIGH | 80,000 |
| PRD-BLR-FOUL | Boiler Fouling Progression | 4 months | HIGH | 120,000 |
| PRD-STACK-RISE | Stack Temperature Rise | 3 months | MEDIUM | 60,000 |
| PRD-WTR-SCALE | Water Treatment Scaling Risk | 12 months | HIGH | 150,000 |
| PRD-SAF-MARGIN | Safety Margin Erosion | 1 month | CRITICAL | 200,000 |
| PRD-FUEL-RISE | Fuel Cost Escalation | 3 months | HIGH | 90,000 |
| PRD-RESIN-EXH | Softener Resin Exhaustion | 8 months | MEDIUM | 80,000 |
| PRD-TRAP-FAIL | Steam Trap Failure Cluster | 6 months | MEDIUM | 35,000 |

---

## Current Condition → Future Trend

```
Current: BLR.EFF.GROSS = 78% (WARNING)
Trend: −0.04/month (DEGRADATION_RATE)
Threshold: 75% (0.75 normalized)
Window: 6 months
Prediction: Efficiency crosses threshold in ~2.5 months
Risk Level: HIGH
Recommended Action: REC-TUBE-CLEAN (preventive)
```

---

## Maintenance Prediction

Predictions link to decision trees for proactive maintenance:

| Prediction | Decision Tree | Preventive Action |
| --- | --- | --- |
| PRD-BLR-FOUL | DT-PRD-001 | REC-TUBE-CLEAN |
| PRD-WTR-SCALE | DT-PRD-002 | REC-WTR-TREAT |
| PRD-TRAP-FAIL | DT-TRAP-001 | DEC-TRAP-PROG |
| PRD-RESIN-EXH | DT-RESIN-001 | REC-WTR-TREAT |

---

## Risk Estimation

```
Prediction Risk Score = baseProbability × urgencyWeight × (1 - confidence/100)

Safety predictions (PRD-SAF-MARGIN) always escalate regardless of probability.
```

Predictions feed risk radar (`shared/risk-radar/`) and executive decision cards.
