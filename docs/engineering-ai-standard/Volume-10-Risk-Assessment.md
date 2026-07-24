# Volume 10 — Risk Assessment

**Standard:** EAS-1.0 · **Export:** [AI_RISK_MATRIX.csv](./AI_RISK_MATRIX.csv)

---

## Engineering Risk Model

Source: `shared/risk-radar/` — probability, severity, impact, time-window scoring.

---

## Risk Score Calculation

```
Risk Score = Probability × Impact Score

Probability tiers: LOW (0.10–0.25), MEDIUM (0.25–0.45), HIGH (0.45–0.60)
Impact tiers: LOW, MEDIUM, HIGH, CRITICAL
```

| Risk Score | Response Level |
| --- | --- |
| ≥ 0.30 | Immediate action required |
| 0.20–0.29 | Schedule within 1 week |
| 0.10–0.19 | Monitor and plan |
| < 0.10 | Log and defer |

---

## Risk Matrix (15 Objects)

| Risk ID | Title | Probability | Impact | Score | Mitigation |
| --- | --- | --- | --- | ---: | --- |
| RISK-001 | Boiler tube failure from scaling | HIGH | CRITICAL | 0.33 | REC-WTR-TREAT |
| RISK-002 | Combustion safety trip | MEDIUM | CRITICAL | 0.23 | REC-BURN-TUNE |
| RISK-003 | Unplanned outage from fouling | MEDIUM | HIGH | 0.30 | REC-TUBE-CLEAN |
| RISK-004 | Fuel cost escalation | HIGH | HIGH | 0.39 | REC-COMB-OPT |
| RISK-010 | Safety margin erosion | LOW | CRITICAL | 0.14 | REC-PM-SCHED |
| RISK-015 | Executive KPI misreporting | LOW | CRITICAL | 0.09 | DEC-ROI-APPROVE |

Full export: [AI_RISK_MATRIX.csv](./AI_RISK_MATRIX.csv)

---

## Engineering Response by Risk Category

| Category | Primary Response | Decision Code |
| --- | --- | --- |
| water-treatment | Water program review | DEC-WTR-TREAT |
| combustion | Combustion tuning | DEC-COMB-TUNE |
| boiler | Planned outage / cleaning | DEC-OUTAGE-PLAN |
| energy | Energy optimization | DEC-ENERGY-OPT |
| steam | Steam system survey | DEC-STEAM-SURVEY |
| safety | Emergency / escalate | DEC-EMRG-SHUTDOWN |
| business | ROI approval | DEC-ROI-APPROVE |

---

## Time-Window Risk

Risk radar evaluates urgency by time window:

| Window | Urgency Multiplier |
| --- | ---: |
| Immediate (< 1 week) | 1.5× |
| Short-term (1–4 weeks) | 1.2× |
| Medium-term (1–3 months) | 1.0× |
| Long-term (> 3 months) | 0.8× |

Safety-critical risks ignore time-window reduction.

---

## Risk → Prediction Link

Every risk object links to a prediction or root cause:

```
RISK-004 (Fuel cost escalation) ← PRD-FUEL-RISE
RISK-001 (Tube failure) ← PRD-WTR-SCALE
RISK-008 (Gas KPI error) ← RCA-GAS-MEAS
```

This ensures risks are evidence-backed, not speculative.
