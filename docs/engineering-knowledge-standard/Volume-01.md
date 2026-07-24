# Volume 01 — Engineering Knowledge Registry

**Standard:** EKS-1.0 · **Ticket:** APP-005A.3

---

## Registry Summary

| Metric | Value | Target |
| --- | ---: | ---: |
| **Total Knowledge Objects** | **587** | ≥ 500 |
| Production lifecycle | 587 | — |
| Implemented in codebase (seed) | 104 | — |
| Plant A experience documented | 25 | — |
| Documented extensions | 458 | — |

---

## Registry Fields

| Field | Definition |
| --- | --- |
| Knowledge ID | Permanent `KN-*` identifier |
| Knowledge Name | Human-readable title |
| Category | Primary classification (Volume 02) |
| Discipline | Engineering discipline |
| Description | One-sentence engineering meaning |
| Owner | Responsible engineering function |
| Version | Semantic version |
| Status | Approved / Verified / Draft |
| Created / Reviewed / Approved | Governance dates |
| Confidence | High / Medium / Low |
| Reference Standard | Authoritative source |
| Priority | Critical / High / Normal / Low |
| Lifecycle | Production / Verified / Draft |
| Source Layer | Code path or documentation origin |

---

## Implementation vs Documentation Gap Analysis

| Layer | Implemented | Documented in EKS | Gap |
| --- | ---: | ---: | --- |
| KB articles (`seed-knowledge.ts`) | 32 | 152 | 120 extensions + Plant A |
| Rules | 22 | 22 | Aligned |
| Findings | 15 | 15 | Aligned |
| Recommendations | 20 | 20 | Aligned |
| Predictions | 15 | 15 | Aligned |
| EVR variables | 59 | 59 | Aligned |
| Root cause rules | 8 | 40 causes | Expanded |
| Reasoning graph | 20 nodes | 37 graph rels | Expanded |
| Cause-effect chains | 2 coded | 50 documented | Expanded |

---

## Duplicate / Conflicting Knowledge Register

| Issue | Location | Resolution |
| --- | --- | --- |
| REC uses `KB-REC-*` not `KB-*` | `seed-recommendations.ts` | EKS maps REC → KN-KB-* canonical |
| Master-data ThermoTech vs EVR Kenuo WNS | master-data vs EVR | Documented in KN-PE-006; reconcile in APP-005A.1B |
| Dual plant IDs | plant-a-utility vs plant-boiler-house-001 | KN-PE-025 |
| Sm³/h vs Nm³/h SCADA tags | EVR metadata | KN-KB-PA-GAS-004 |
| Internal experience stubs | KB-INT-CMB-001 etc. | Documented as KN-KB-EXT-* pending articles |

---

## Machine-Readable Export

Full registry: [Knowledge-Registry.csv](./Knowledge-Registry.csv) — **587 rows**

Governance: [Knowledge-Governance.csv](./Knowledge-Governance.csv)
