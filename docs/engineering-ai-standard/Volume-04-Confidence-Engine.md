# Volume 04 — Confidence Engine

**Standard:** EAS-1.0 · **Export:** [AI_CONFIDENCE_RULES.csv](./AI_CONFIDENCE_RULES.csv)

---

## Confidence Calculation Philosophy

Confidence is **never assumed**. Every AI conclusion carries a confidence score derived from evidence quality, source type, and completeness.

**Rule:** Unknown must remain Unknown (see Volume 15).

---

## Confidence Sources

| Source Type | Tier | Base Score | Weight | Engine |
| --- | --- | ---: | ---: | --- |
| SCADA / PLC | HIGH | 95 | 1.0 | EVR binding |
| Operator patrol | HIGH | 90 | 0.95 | Gas totalizer checkpoint |
| Laboratory | HIGH | 92 | 0.98 | Hardness / chemistry |
| Calculated | MEDIUM | 75 | 0.85 | Formula registry (EFS) |
| Virtual instrument | LOW–MEDIUM | 55 | 0.70 | DTS virtual instruments |
| Estimated | LOW | 45 | 0.60 | Main water meter |
| Expert rule | MEDIUM–HIGH | 80 | 0.90 | Rule engine |
| Multi-rule finding | HIGH | 85 | 0.92 | ≥2 rules triggered |
| Root cause verified | HIGH | 88 | 0.93 | Verification validator |

---

## Confidence Reduction Rules

| Condition | Adjustment | Rule ID |
| --- | --- | --- |
| Contradicting evidence present | −15% | CONF-019 |
| Missing required evidence | −25% | CONF-020 |
| Incomplete patrol (missing checkpoint) | −20% | CONF-022 |
| Virtual-only evidence path | Cap at Medium (60) | CONF-023 |
| Missing / unavailable data | Unknown (0) | CONF-025 |

---

## Engine-Specific Confidence

| Engine | Path | Method |
| --- | --- | --- |
| Rule confidence | `engineering-rule/confidence/confidence.engine.ts` | weight + conditions + severity → 0–100 |
| Correlation confidence | `engineering-correlation/confidence-engine.ts` | Rule strength × signal quality |
| Root cause confidence | `root-cause-reasoning/confidence.ts` | Evidence completeness × discipline support |
| Explainability breakdown | `explainability/confidence-breakdown.ts` | Per-evidence-item weighted sum |
| Pipeline stage confidence | `execution-orchestrator.ts` | Per-adapter stage output |
| Operator confidence | `operator-analysis/confidence-summary.aggregator.ts` | Patrol completeness aggregate |

---

## Virtual Instrument Confidence

From DTS-1.0 Volume 07 and Volume 12:

| Virtual Instrument | Max Confidence |
| --- | --- |
| Virtual Draft Pressure | Low–Medium (55) |
| Virtual Economizer ΔT | Medium (65) |
| Manual Vibration Index | Medium (60) |
| Estimated Main Water Meter | Low (45) |
| Estimated Boiler Health | Medium (68) |

Any conclusion relying solely on virtual instruments is capped at **Medium**.

---

## Historical Confidence

Trend-based predictions use historical data depth:

| Data Depth | Confidence Modifier |
| --- | --- |
| ≥ 90 days continuous | +10% |
| 30–89 days | Baseline |
| < 30 days | −15% |
| No history | Unknown — no prediction |

---

## Expert Rule Confidence

Rule confidence formula (from `confidence.engine.ts`):

```
Rule Confidence = confidenceWeight × (conditionsMet / totalConditions) × severityMultiplier

Severity multipliers: critical=1.2, high=1.0, medium=0.9, low=0.7
```

Full export: [AI_CONFIDENCE_RULES.csv](./AI_CONFIDENCE_RULES.csv) — 25 rules.
