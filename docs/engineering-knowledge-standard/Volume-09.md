# Volume 09 — Engineering Reasoning Chain

**Standard:** EKS-1.0 · **Ticket:** APP-005A.3

---

## Standard Explainable Reasoning Chain

```
Observation (operator patrol / SCADA)
  ↓
Evidence (snapshot / gas evidence chain)
  ↓
Rule (KN-RULE-*)
  ↓
Knowledge (KN-KB-*)
  ↓
Finding (KN-FND-*)
  ↓
Recommendation (KN-REC-*)
  ↓
Expected Impact (estimated saving %)
  ↓
Business Impact (fuel cost / ROI)
```

Every recommendation must be explainable through this chain. No black-box outputs.

---

## Plant A Exemplar — Gas Totalizer Submit

| Step | Artifact |
| --- | --- |
| Observation | Operator enters GAS.METER.TOTALIZER.VB at checkpoint 9 |
| Evidence | 9-step gas evidence chain (APP-004I) |
| Formula | FMT-GAS-001 → FMT-GAS-007 |
| Rule | ENG-FUEL-HIGH (if SFC exceeds threshold) |
| Knowledge | KN-KB-PA-GAS-001 |
| Finding | FND-FUEL-HIGH |
| Recommendation | REC-COMB-OPT |
| Expected Impact | 2–4% fuel savings |
| Business Impact | fuel-cost category |

---

## Implemented Explainability Modules

| Module | Path | Role |
| --- | --- | --- |
| Explainability | `shared/explainability/` | 6 templates |
| Reasoning Graph | `shared/reasoning-graph/` | 20 nodes, 17 edges |
| Root Cause | `shared/root-cause-reasoning/` | 8 problem rules |
| Evidence | `shared/evidence/` | Evidence packages |
| KPI Graph | `shared/kpi-graph/` | 24 nodes, 20 edges |

---

## Reasoning Chain Requirements for AI/LLM (Volume 12)

Future LLM integration must emit the full chain above with:

- Knowledge ID citation
- Formula ID citation
- Rule ID citation
- Evidence ID citation
- Confidence score
