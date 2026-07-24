# Volume 13 — Knowledge Governance

**Standard:** EAS-1.0 · **Ticket:** APP-005A.5

---

## AI Knowledge Governance

All AI reasoning objects are governed under the EKS-1.0 knowledge constitution with AI-specific extensions defined here.

---

## ID Registry

| ID Prefix | Domain | Count | Source |
| --- | --- | ---: | --- |
| `BLR-`, `HT-`, `COMB-`, `WTR-`, `ENG-`, `STM-`, `SAF-`, `UTIL-` | Rules | 22 | seed-rules.ts |
| `FND-` | Findings | 15 | seed-findings.ts |
| `REC-` | Recommendations | 20 | seed-recommendations.ts |
| `PRD-` | Predictions | 15 | seed-predictions.ts |
| `DEC-` | Decisions | 25 | seed-decisions.ts |
| `KB-` | In-app knowledge templates | 32 | seed-knowledge.ts |
| `KN-` | EKS master knowledge | 587 | Knowledge-Registry.csv |
| `RCA-` | Root cause (AI registry) | 9 | root-cause-reasoning/registry.ts |
| `RC-` | Root cause (EKS) | 40 | Root-Cause.csv |
| `AIR-` | AI reasoning registry | 97 | AI_REASONING_REGISTRY.csv |
| `EXP-` | Explanation templates | 15 | AI_EXPLANATION_LIBRARY.csv |
| `EVC-` | Evidence objects | 20 | AI_EVIDENCE_CHAIN.csv |
| `CONF-` | Confidence rules | 25 | AI_CONFIDENCE_RULES.csv |
| `COR-` | Correlation rules | 10 | engineering-correlation + CDC |
| `RISK-` | Risk objects | 15 | AI_RISK_MATRIX.csv |
| `DT-` | Decision trees | 25 | AI_DECISION_TREE.csv |

---

## Versioning

| Artifact | Version | Governance |
| --- | --- | --- |
| EAS Standard | 1.0.0 | This freeze |
| EIP Pipeline | bupms-eip-v1 | engineering-execution/constants |
| Rule seeds | DEFAULT_RULE_VERSION | seed-rules.ts |
| CSV registries | 2026-07-22 dated snapshot | docs/engineering-ai-standard/ |

**Change rule:** Any new rule, finding, or recommendation requires CSV + volume update and EAS minor version bump.

---

## Cross-Registry Alignment

| Runtime ID | EKS Equivalent | Status |
| --- | --- | --- |
| KB-CMB-001 | KN-KB-CMB-001 | Aligned |
| KB-REC-001 | KN-REC-BURN-TUNE | Documented (code prefix difference) |
| REC-BURN-TUNE | Recommendation-Library.csv | Aligned (20/20) |
| RCA-FUEL-HIGH | RC-* subset | Partial (9 runtime / 40 EKS) |

Reconciliation tracked as EAS-REC-001: KB-* vs KN-* prefix alignment in runtime seeds.

---

## Governance Workflow

```
New reasoning object proposed
  ↓
Engineering discipline review
  ↓
Knowledge registry check (EKS — no duplicate)
  ↓
Formula registry check (EFS — if calculated)
  ↓
AI registry update (CSV + volume)
  ↓
Freeze checkpoint
```

Aligns with DTS-1.0 Volume 16 governance and EKS Volume 15 approval workflow.

---

## Ownership

| Object Type | Owner |
| --- | --- |
| Rules | Chief Boiler Engineer |
| Findings / Recommendations | Chief Process Engineer |
| Predictions | Reliability Engineer |
| Decisions | Energy Manager + Lead Software Architect |
| Root Cause | Reliability Engineer |
| Confidence rules | Instrumentation Engineer |
| Explanation templates | Principal Software Architect |
