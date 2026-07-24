# Volume 11 — Explanation Layer

**Standard:** EAS-1.0 · **Export:** [AI_EXPLANATION_LIBRARY.csv](./AI_EXPLANATION_LIBRARY.csv)

---

## Explanation Requirement

**Every AI conclusion must explain:**

| Element | Required | Source |
| --- | --- | --- |
| **Why** | Yes | Natural language summary |
| **Evidence** | Yes | Evidence chain items |
| **Formula** | If calculated | FMT-* from EFS-1.0 |
| **Knowledge** | Yes | KN-* from EKS-1.0 |
| **Recommendation** | If actionable | REC-* code |

No conclusion may be presented without these elements when available.

---

## Explainability Architecture

Source: `shared/explainability/`

| Module | Role |
| --- | --- |
| `evidence-chain.ts` | Supporting + contradicting evidence |
| `confidence-breakdown.ts` | Per-source confidence weights |
| `rule-trace.ts` | Which rules fired and why |
| `assumption-trace.ts` | Explicit assumptions declared |
| `alternative-causes.ts` | Competing hypotheses ranked |

Rendered in Mission Control via `engineering-pipeline-panel.tsx` and `mission-control-evidence-drawer.tsx`.

---

## Explanation Library (15 Templates)

| Exp ID | Question | Key Evidence | Formula | Recommendation |
| --- | --- | --- | --- | --- |
| EXP-001 | Why fuel consumption is high | EVC-006, COR-006 | FMT-GAS-001 | REC-COMB-OPT |
| EXP-002 | Why boiler efficiency is low | EVC-002, FND-BOILER-FOUL | FMT-BLR-001 | REC-TUBE-CLEAN |
| EXP-003 | Why water hardness matters | EVC-004, chain-hardness | FMT-DSC-FWD-005 | REC-WTR-TREAT |
| EXP-004 | Why condensate return is critical | chain-condensate | FMT-DSC-FWD-006 | REC-COND-REC |
| EXP-006 | Why gas totalizer patrol matters | EVC-001, EVC-016–018 | FMT-GAS-001 | REC-AFR-CAL |
| EXP-010 | Why unknown must remain unknown | CONF-025 | — | — |
| EXP-012 | Why executive KPI follows evidence | EVC-016–018 | FMT-GAS-003 | DEC-ROI-APPROVE |

Full export: [AI_EXPLANATION_LIBRARY.csv](./AI_EXPLANATION_LIBRARY.csv)

---

## Explanation Format (Standard)

```
CONCLUSION: [Finding or recommendation title]
CONFIDENCE: [XX%] — [tier label]

WHY:
  [Natural language explanation in engineering terms]

EVIDENCE:
  ✓ [Supporting item 1] — [source, value]
  ✓ [Supporting item 2] — [source, value]
  ✗ [Contradicting item] — [source, value] (if any)

FORMULA:
  [FMT-XXX]: [formula name and inputs]

KNOWLEDGE:
  [KN-XXX]: [knowledge article title]

RECOMMENDATION:
  [REC-XXX]: [action title] — estimated saving [X%]
```

---

## Operator vs Engineer vs Executive Wording

See Volume 12 for approved terminology per audience. Explanation layer selects wording tier based on consumer context.
