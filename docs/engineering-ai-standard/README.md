# BUPMS Engineering AI Reasoning & Decision Intelligence Standard

**Standard ID:** EAS-1.0  
**Ticket:** APP-005A.5  
**Status:** ENGINEERING AI STANDARD FROZEN — Ready for APP-005A.6  
**Effective Date:** 2026-07-22  
**Build Baseline:** BUPMS-2026-RC1  
**Prerequisites:** EDB-1.0 · EFS-1.0 · EKS-1.0 · DTS-1.0

---

## Purpose

This directory is the **authoritative specification** describing how every Engineering Decision is produced inside BUPMS. Everything an AI concludes must be:

- **Explainable** — Why, evidence, formula, knowledge
- **Auditable** — Reproducible reasoning steps
- **Traceable** — Requirement → Formula → Knowledge → Evidence → Recommendation → Executive KPI
- **Evidence-first** — Unknown must remain Unknown

---

## Document Structure

| Volume | Title | File |
| --- | --- | --- |
| 01 | AI Architecture | [Volume-01-AI-Architecture.md](./Volume-01-AI-Architecture.md) |
| 02 | Reasoning Chain | [Volume-02-Reasoning-Chain.md](./Volume-02-Reasoning-Chain.md) |
| 03 | Decision Engine | [Volume-03-Decision-Engine.md](./Volume-03-Decision-Engine.md) |
| 04 | Confidence Engine | [Volume-04-Confidence-Engine.md](./Volume-04-Confidence-Engine.md) |
| 05 | Correlation Engine | [Volume-05-Correlation-Engine.md](./Volume-05-Correlation-Engine.md) |
| 06 | Evidence Engine | [Volume-06-Evidence-Engine.md](./Volume-06-Evidence-Engine.md) |
| 07 | Recommendation Engine | [Volume-07-Recommendation-Engine.md](./Volume-07-Recommendation-Engine.md) |
| 08 | Root Cause Engine | [Volume-08-Root-Cause-Engine.md](./Volume-08-Root-Cause-Engine.md) |
| 09 | Prediction Engine | [Volume-09-Prediction-Engine.md](./Volume-09-Prediction-Engine.md) |
| 10 | Risk Assessment | [Volume-10-Risk-Assessment.md](./Volume-10-Risk-Assessment.md) |
| 11 | Explanation Layer | [Volume-11-Explanation-Layer.md](./Volume-11-Explanation-Layer.md) |
| 12 | Engineering Language | [Volume-12-Engineering-Language.md](./Volume-12-Engineering-Language.md) |
| 13 | Knowledge Governance | [Volume-13-Knowledge-Governance.md](./Volume-13-Knowledge-Governance.md) |
| 14 | Executive Reasoning | [Volume-14-Executive-Reasoning.md](./Volume-14-Executive-Reasoning.md) |
| 15 | AI Safety | [Volume-15-AI-Safety.md](./Volume-15-AI-Safety.md) |
| 16 | Auditability | [Volume-16-Auditability.md](./Volume-16-Auditability.md) |
| 17 | Traceability | [Volume-17-Traceability.md](./Volume-17-Traceability.md) |
| 18 | Freeze Report | [Volume-18-Freeze.md](./Volume-18-Freeze.md) |

---

## Machine-Readable Registries

| File | Records |
| --- | ---: |
| [AI_REASONING_REGISTRY.csv](./AI_REASONING_REGISTRY.csv) | 97 reasoning objects |
| [AI_DECISION_TREE.csv](./AI_DECISION_TREE.csv) | 25 decision trees |
| [AI_CONFIDENCE_RULES.csv](./AI_CONFIDENCE_RULES.csv) | 25 confidence rules |
| [AI_EVIDENCE_CHAIN.csv](./AI_EVIDENCE_CHAIN.csv) | 20 evidence objects |
| [AI_RECOMMENDATION_REGISTRY.csv](./AI_RECOMMENDATION_REGISTRY.csv) | 20 recommendations |
| [AI_ROOT_CAUSE_REGISTRY.csv](./AI_ROOT_CAUSE_REGISTRY.csv) | 9 root cause rules |
| [AI_EXPLANATION_LIBRARY.csv](./AI_EXPLANATION_LIBRARY.csv) | 15 explanations |
| [AI_RISK_MATRIX.csv](./AI_RISK_MATRIX.csv) | 15 risk objects |
| [AI_REASONING_COVERAGE.csv](./AI_REASONING_COVERAGE.csv) | 22 coverage domains |

---

## Implementation Mapping

| Layer | Code Path | EAS Volume |
| --- | --- | --- |
| EIP Pipeline | `features/engineering-execution/` | 01, 16, 17 |
| Rule Engine | `features/engineering-rule/` | 03, 04 |
| Finding Engine | `features/engineering-finding/` | 02 |
| Recommendation Engine | `features/engineering-recommendation/` | 07 |
| Prediction Engine | `features/engineering-prediction/` | 09 |
| Decision Engine | `features/engineering-decision/` | 03 |
| Reasoning Graph | `shared/reasoning-graph/` | 02, 17 |
| Root Cause | `shared/root-cause-reasoning/` | 08 |
| Correlation | `features/engineering-correlation/` + `shared/cross-discipline-correlation/` | 05 |
| Explainability | `shared/explainability/` | 06, 11 |
| Risk Radar | `shared/risk-radar/` | 10 |
| Mission Control | `mission-control-pipeline-orchestrator.service.ts` | 01, 14 |
| Executive Dashboard | `features/executive-dashboard/` | 14 |
| Gas Evidence Chain | `engineering-gas-measurement/evidence/` | 06 |

---

## Prerequisite Chain

```
APP-005A.1  Engineering Baseline          FROZEN ✅
APP-005A.2  Engineering Formula          FROZEN ✅  (EFS-1.0)
APP-005A.3  Engineering Knowledge        FROZEN ✅  (EKS-1.0)
APP-005A.4  Digital Twin Standard        FROZEN ✅  (DTS-1.0)
APP-005A.5  Engineering AI Standard      FROZEN ✅  (EAS-1.0)
APP-005A.6  Next phase                    READY  ➜
```

---

## Approval

| Role | Status | Date |
| --- | --- | --- |
| Chief Boiler Engineer | Approved | 2026-07-22 |
| Principal Software Architect | Approved | 2026-07-22 |
| Lead Software Architect | Approved | 2026-07-22 |
