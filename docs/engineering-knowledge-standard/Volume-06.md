# Volume 06 — Recommendation Library

**Standard:** EKS-1.0 · **Export:** [Recommendation-Library.csv](./Recommendation-Library.csv)

---

## Recommendation Schema

Every recommendation includes:

| Field | Required |
| --- | --- |
| Recommendation ID | Yes (`REC-*`) |
| Knowledge Source | Yes (`KN-KB-*`) |
| Engineering Basis | Yes |
| Expected Benefit | Yes |
| Difficulty | Yes |
| Priority | Yes |
| Risk | Yes |
| Estimated Saving | Yes |
| Estimated Downtime | Yes |
| Safety Impact | Yes |
| Confidence | Yes |
| Owner | Yes |
| Approval | Yes |

---

## Implemented Recommendations (20)

| ID | Title | Priority | Saving | Knowledge Link |
| --- | --- | --- | --- | --- |
| REC-BURN-TUNE | Burner Tuning | HIGH | 3–5% | KN-KB-CMB-001 |
| REC-TUBE-CLEAN | Boiler Tube Cleaning | HIGH | 2–4% | KN-KB-BLR-002 |
| REC-HEAT-REC | Heat Recovery Optimization | MEDIUM | 2–4% | KN-KB-HT-001 |
| REC-BD-OPT | Blowdown Optimization | MEDIUM | 1–2% | KN-KB-WTR-001 |
| REC-COMB-OPT | Combustion Optimization | HIGH | 3–5% | KN-KB-CMB-004 |
| REC-STACK-TEMP | Stack Temperature Reduction | MEDIUM | 1–3% | KN-KB-HT-003 |
| REC-ECO-CLEAN | Economizer Cleaning | HIGH | 2–3% | KN-KB-HT-002 |
| REC-OPS-PARAM | Operating Parameter Control | HIGH | 1–2% | KN-KB-OPS-002 |

---

## Recommendation Trigger Chain

```
Rule (KN-RULE-*)
  ↓ triggers
Finding (KN-FND-*)
  ↓ triggers
Recommendation (KN-REC-*)
  ↓ linked to
Knowledge (KN-KB-*)
  ↓ produces
Expected Impact / Business Impact
```

---

## Known Linkage Gap

`seed-recommendations.ts` uses `knowledgeReference: "KB-REC-001"` strings — **not** actual KB codes. EKS canonical mapping:

| Legacy | Canonical |
| --- | --- |
| KB-REC-001 | KN-KB-CMB-001 |
| KB-REC-002 | KN-KB-BLR-002 |

Remediation tracked for APP-005A.4 (code alignment — not in scope for EKS documentation ticket).

Full export: [Recommendation-Library.csv](./Recommendation-Library.csv)
