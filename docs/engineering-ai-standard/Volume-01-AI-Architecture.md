# Volume 01 — AI Architecture

**Standard:** EAS-1.0 · **Ticket:** APP-005A.5

---

## Overall AI Architecture

BUPMS implements **dual pipeline architecture** for engineering AI reasoning:

1. **Engineering Intelligence Pipeline (EIP)** — 21-stage backend chain (`bupms-eip-v1`)
2. **Mission Control Pipeline** — 12-stage UI-facing boiler intelligence orchestrator

There is no monolithic `engineering-reasoning` module. Reasoning is distributed across:

| Component | Path |
| --- | --- |
| Reasoning Graph | `shared/reasoning-graph/` |
| Root Cause Reasoning | `shared/root-cause-reasoning/` |
| Explainability | `shared/explainability/` |
| EIP Orchestrator | `features/engineering-execution/` |
| Mission Control | `mission-control-pipeline-orchestrator.service.ts` |

---

## Primary Reasoning Flow

```
Operator
  ↓
Observation (production-logsheet / SCADA)
  ↓
Snapshot (engineering-snapshot)
  ↓
Execution (engineering-execution — EIP)
  ↓
Evidence (explainability + gas-evidence-chain)
  ↓
Correlation (engineering-correlation + cross-discipline-correlation)
  ↓
Reasoning (reasoning-graph + root-cause-reasoning)
  ↓
Finding (engineering-finding)
  ↓
Recommendation (engineering-recommendation)
  ↓
Business Impact (enterprise-intelligence)
  ↓
Executive KPI (executive-dashboard)
```

---

## EIP Pipeline Stages (21)

Defined in `features/engineering-execution/constants/index.ts`:

| Stage | Purpose |
| --- | --- |
| calculation | Formula registry execution (EFS) |
| performance | KPI performance evaluation |
| rule | 22 engineering rules |
| finding | 15 finding templates |
| recommendation | 20 recommendation templates |
| knowledge | 32 knowledge templates (EKS subset) |
| prediction | 15 prediction templates |
| decision | 25 decision strategies |
| work-order | Work order generation |
| automation | Automation templates |
| execution-runtime | Runtime execution |
| monitoring | SLA / queue monitoring |
| verification | Root cause validation |
| feedback | Lessons learned |
| knowledge-reinjection | Knowledge promotion |
| adaptive-intelligence | Learning engines |
| ai-optimization | Rec/pred/dec optimizers |
| engineering-plant-state | Plant health aggregation |
| digital-twin | Twin state sync (DTS) |
| fleet-intelligence | Fleet aggregation |
| enterprise-intelligence | Business KPI / executive |

**Pipeline version:** `bupms-eip-v1`

---

## Mission Control Pipeline (12)

```
Discipline Intelligence
  ↓ Boiler Health Index
Timeline + Forecast
  ↓ Cross-Discipline Correlation
Root Cause Reasoning
  ↓ Operational Priority
Engineering Opportunity
  ↓ Executive Decision Card
Situation Awareness
  ↓ Risk Radar
Action Center
  ↓ Fleet Intelligence
Explainability / Evidence Chain
  ↓ Executive KPI View
```

Orchestrated in `mission-control-pipeline-orchestrator.service.ts`.

---

## Cross-Standard Integration

| Standard | Role in AI Architecture |
| --- | --- |
| **EFS-1.0** | Calculation stage — 138 formulas |
| **EKS-1.0** | Knowledge stage — 587 knowledge objects |
| **DTS-1.0** | Digital twin stage — 28 twin nodes |
| **EDB-1.0** | Engineering baseline constraints |

---

## Plant A Context

All AI reasoning is scoped to **Plant A Boiler House**:

- 2×15 TPH + 1×10 TPH boilers
- Gas totalizer patrol (checkpoint 9)
- 2-hour inspection route
- Dresser G650 / miniELCOR gas measurement chain
- Operator → Supervisor → Engineering → Executive workflow

No generic AI — every conclusion maps to implemented Plant A infrastructure.
