# BUPMS Engineering Knowledge Standard

**Standard ID:** EKS-1.0  
**Ticket:** APP-005A.3  
**Status:** ENGINEERING KNOWLEDGE FROZEN — Ready for APP-005A.4  
**Effective Date:** 2026-07-21  
**Build Baseline:** BUPMS-2026-RC1  
**Prerequisite:** EFS-1.0 (APP-005A.2 — Engineering Formula Standard)

---

## Purpose

This directory is the **Engineering Knowledge Constitution** of BUPMS. No engineering recommendation, rule, finding, or AI reasoning output may exist outside this standard.

Every knowledge object is:

- Documented
- Traceable
- Auditable
- Explainable
- Governed
- Versioned
- Confidence-rated

---

## Document Structure

| Volume | Title | File |
| --- | --- | --- |
| 01 | Engineering Knowledge Registry | [Volume-01.md](./Volume-01.md) |
| 02 | Knowledge Classification | [Volume-02.md](./Volume-02.md) |
| 03 | Engineering Knowledge Sources | [Volume-03.md](./Volume-03.md) |
| 04 | Cause–Effect Library | [Volume-04.md](./Volume-04.md) |
| 05 | Root Cause Library | [Volume-05.md](./Volume-05.md) |
| 06 | Recommendation Library | [Volume-06.md](./Volume-06.md) |
| 07 | Failure Mode Library | [Volume-07.md](./Volume-07.md) |
| 08 | Decision Tree Library | [Volume-08.md](./Volume-08.md) |
| 09 | Engineering Reasoning Chain | [Volume-09.md](./Volume-09.md) |
| 10 | Engineering Knowledge Graph | [Volume-10.md](./Volume-10.md) |
| 11 | Knowledge Confidence Model | [Volume-11.md](./Volume-11.md) |
| 12 | AI Engineering Governance | [Volume-12.md](./Volume-12.md) |
| 13 | Plant Experience Knowledge Base | [Volume-13.md](./Volume-13.md) |
| 14 | Engineering Best Practice Library | [Volume-14.md](./Volume-14.md) |
| 15 | Knowledge Coverage Matrix | [Volume-15.md](./Volume-15.md) |
| 16 | Engineering Knowledge Freeze | [Volume-16.md](./Volume-16.md) |

---

## Machine-Readable Registries

| File | Records | Purpose |
| --- | ---: | --- |
| [Knowledge-Registry.csv](./Knowledge-Registry.csv) | **587** | Master knowledge registry |
| [Cause-Effect.csv](./Cause-Effect.csv) | 50 | Cause–effect chains |
| [Root-Cause.csv](./Root-Cause.csv) | 40 | Root cause mappings |
| [Recommendation-Library.csv](./Recommendation-Library.csv) | 20 | Recommendation catalog |
| [Failure-Mode.csv](./Failure-Mode.csv) | 50 | FMEA knowledge base |
| [Decision-Tree.csv](./Decision-Tree.csv) | 25 | Decision paths |
| [Knowledge-Graph.csv](./Knowledge-Graph.csv) | 37 | Graph relationships |
| [Best-Practice.csv](./Best-Practice.csv) | 30 | Operational best practices |
| [Plant-Experience.csv](./Plant-Experience.csv) | 25 | Plant A experience |
| [Knowledge-Coverage.csv](./Knowledge-Coverage.csv) | 30+ | Variable coverage audit |
| [Knowledge-Governance.csv](./Knowledge-Governance.csv) | 587 | Lifecycle governance |
| [Knowledge-Confidence.csv](./Knowledge-Confidence.csv) | 100 | Confidence profiles |

---

## Knowledge ID Convention

```
KN-{TYPE}-{IDENTIFIER}
```

| Prefix | Type | Count |
| --- | --- | ---: |
| `KN-KB-*` | Knowledge articles | 152 |
| `KN-VAR-*` | EVR variable knowledge | 59 |
| `KN-RULE-*` | Engineering rules | 22 |
| `KN-FND-*` | Findings | 15 |
| `KN-REC-*` | Recommendations | 20 |
| `KN-PRD-*` | Predictions | 15 |
| `KN-CE-*` | Cause–effect links | 50 |
| `KN-RC-*` | Root causes | 40 |
| `KN-FM-*` | Failure modes | 50 |
| `KN-DT-*` | Decision tree nodes | 43 |
| `KN-BP-*` | Best practices | 30 |
| `KN-PE-*` | Plant experience | 25 |
| `KN-ASM-*` | Assumptions | 20 |
| `KN-ROUTE-*` | Patrol checkpoints | 9 |
| `KN-GRAPH-*` | Graph relationships | 37 |

---

## Plant A Implementation Basis

This standard is derived from the **actual Plant A Boiler House implementation**:

- Gas measurement chain (Dresser G650 / miniELCOR / AGA8-G2)
- 9-checkpoint operator patrol route
- Kenuo WNS EVR variable library
- 2-hour inspection collection strategy
- Engineering pipeline (Rule → Finding → Recommendation → Decision)
- Formula registry EFS-1.0 (138 formulas)

---

## Approval

| Role | Status | Date |
| --- | --- | --- |
| Chief Boiler Engineer | Approved | 2026-07-21 |
| Knowledge Engineer | Approved | 2026-07-21 |
| Lead Software Architect | Approved | 2026-07-21 |
