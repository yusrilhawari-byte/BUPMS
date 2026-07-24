# Volume 12 — AI Engineering Governance

**Standard:** EKS-1.0 · **Ticket:** APP-005A.3

---

## Purpose

Every AI recommendation (current adaptive/optimization engines and future LLM integration) must include full traceability. **No black-box recommendations allowed.**

---

## Mandatory AI Output Fields

| Field | Required | Example |
| --- | --- | --- |
| Knowledge ID | Yes | KN-KB-CMB-001 |
| Formula ID | Yes | FMT-BLR-001 |
| Rule ID | If triggered | COMB-XS-AIR |
| Evidence ID | Yes | gas-evidence-chain step |
| Confidence | Yes | High / Medium / Low |
| Source | Yes | ASME PTC 4 |
| Revision | Yes | 1.0.0 |
| Owner | Yes | Combustion Engineering |
| Approval | Yes | Approved / Draft |

---

## Current AI Modules (Governance Scope)

| Module | Templates | EKS Compliance |
| --- | ---: | --- |
| engineering-adaptive-intelligence | 35+ | Partial — needs KN-ID binding |
| engineering-ai-optimization | 35+ | Partial — needs KN-ID binding |
| engineering-knowledge-reinjection | seeded | Partial |
| engineering-prediction | 15 PRD | Documented in EKS |
| Future LLM integration | — | Must conform to EKS-1.0 |

---

## AI Governance Rules

1. AI output without Knowledge ID → **rejected**
2. AI output without Formula ID (when calculation involved) → **rejected**
3. Low confidence AI recommendations → display warning, no auto-execution
4. AI may not override Safety rules (KB-SAF-*, NFPA)
5. AI recommendations require human approval for shutdown-required actions
6. All AI sessions logged to audit trail

---

## Explainability Template Binding

`shared/explainability/registry.ts` — 6 templates must map to EKS reasoning chain (Volume 09).

---

## LLM Integration Readiness Checklist

| Requirement | Status |
| --- | --- |
| 587 knowledge objects registered | Complete |
| Cause-effect chains documented | Complete |
| Root cause library | Complete |
| Recommendation traceability | Complete |
| Formula standard EFS-1.0 linked | Complete |
| RAG corpus from EKS volumes | Ready for APP-005A.4 |
