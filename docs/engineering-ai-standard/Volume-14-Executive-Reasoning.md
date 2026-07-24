# Volume 14 — Executive Reasoning

**Standard:** EAS-1.0 · **Ticket:** APP-005A.5

---

## Executive Reasoning Architecture

Executive conclusions derive from the full EIP pipeline, aggregated through:

| Layer | Path | Output |
| --- | --- | --- |
| Enterprise Intelligence | `features/enterprise-intelligence/` | ENT-KPI-*, business impact |
| Executive Decision Card | `shared/executive-decision-card/` | Headline, status, owner |
| Executive Dashboard | `features/executive-dashboard/` | Scorecard widgets |
| Fleet Intelligence | `features/fleet-intelligence/` | Fleet aggregation |
| Reasoning Graph | `shared/reasoning-graph/` | Business loss chains |

---

## Business KPI Mapping

| Executive KPI | Source Chain | Formula | Evidence |
| --- | --- | --- | --- |
| **Annual Fuel Saving** | REC-* benefitTemplate.costSaving | Aggregated | Measured fuel chain |
| **Fuel Cost** | GAS.SFC × fuel price × production | FMT-GAS-003 | EVC-001, EVC-016–018 |
| **CO₂ Reduction** | benefitTemplate.co2Reduction | Emission factor × fuel saved | Combustion data |
| **Boiler Availability** | Plant state + prediction risk | — | PRD-SAF-MARGIN, FND-SAF-MARGIN |
| **Reliability Index** | Health score + PM schedule | — | FND-SAF-MARGIN, REC-PM-SCHED |
| **Specific Fuel Consumption** | GAS.SFC | FMT-GAS-001 | Gas totalizer patrol |
| **Energy Performance (EnPI)** | ENG-ENPI-POOR rule | FMT-ENG-001 | Daily energy KPI |
| **Steam Cost** | ENG-STEAM-COST rule | FMT-GAS-003 | Fuel + steam output |

---

## Executive Decision Trees

| Tree | Condition | Executive Action |
| --- | --- | --- |
| DT-EXEC-001 | Fuel cost impact > threshold | DEC-ROI-APPROVE |
| DT-EXEC-002 | Annual saving > 50,000 | DEC-ENERGY-OPT |

---

## Reasoning Graph → Executive KPI

### Chain 1: Hardness → Business Loss

```
Water Hardness → Scaling → Efficiency ↓ → SFC ↑ → Fuel Cost ↑ → Business Loss
```

Executive sees: *"Water treatment degradation causing estimated annual fuel cost increase. Approve REC-WTR-TREAT."*

### Chain 2: Condensate → Production Cost

```
Condensate Return ↓ → Feedwater Temp ↓ → Economizer Loss → Fuel ↑ → CO₂ ↑ → Production Cost ↑
```

Executive sees: *"Condensate recovery improvement offers 18,000 annual saving. Approve DEC-COND-REC."*

---

## Executive Decision Card Fields

```typescript
{
  headline: string;        // "Fuel cost 12% above target"
  status: string;          // WARNING / CRITICAL / NORMAL
  owner: string;           // Assigned decision owner
  summary: string;         // Quantified business impact
  recommendedDecision: string;  // DEC-XXX code
  confidence: number;      // Evidence-backed confidence
  annualImpact: number;    // Cost or saving
}
```

Rendered in Mission Control pipeline after risk radar and before action center.

---

## Plant A Executive Context

- 40 TPH total boiler capacity (2×15 + 1×10)
- Gas totalizer patrol is authoritative fuel input
- Executive KPI accuracy depends on gas evidence chain completeness (CONF-021)
- All executive numbers trace to EFS formulas — never LLM-estimated
