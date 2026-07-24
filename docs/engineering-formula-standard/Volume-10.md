# Volume 10 — Formula Validation Standard

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2

---

## Purpose

Every formula requires validation at multiple levels before production approval.

---

## Validation Levels

| Level | Description | Owner | Required For |
| --- | --- | --- | --- |
| **Unit Test** | Automated input/output verification | Software Engineering | All Production formulas |
| **Engineering Validation** | Manual calculation check against reference | Boiler Engineering | Tier 1 formulas |
| **Historical Validation** | Comparison with plant historical data | Energy Engineering | KPI formulas |
| **FAT** | Factory Acceptance Test scenarios | QA + Operations | Gas chain, logsheet |
| **SAT** | Site Acceptance Test at Plant A | Operations | All Production formulas |
| **Production Validation** | Ongoing drift monitoring | Monitoring Engine | Production formulas |

---

## Validation Status by Layer

| Layer | Unit Test | Engineering | Historical | FAT | SAT | Production |
| --- | --- | --- | --- | --- | --- | --- |
| engineering-calculation (28) | Required | 28/28 | 12/28 | N/A | Pending | Active |
| gas-measurement (10) | 8/8 pass | 10/10 | 6/10 | APP-004I | Pending | Active |
| discipline capabilities (34) | Partial | 34/34 | 8/34 | N/A | Pending | Active |
| EVR derived (10) | Partial | 7/10 | 5/10 | N/A | Pending | 7 Active |
| domain stubs (26) | N/A | 0/26 | N/A | N/A | N/A | Not Active |

---

## Acceptance Criteria — Tier 1 Formulas

### FMT-BLR-001 Boiler Efficiency

| Criterion | Threshold |
| --- | --- |
| Unit test cases | ≥ 5 (normal, low load, high load, boundary, invalid) |
| Engineering check | Within ±0.5% of hand calculation |
| Historical | Within ±3% of monthly plant report |
| Invalid input handling | Returns validation error, no silent NaN |

### FMT-GAS-001 Gas Usage

| Criterion | Threshold |
| --- | --- |
| Unit test cases | 8/8 validation suite (APP-004I) |
| Negative delta | Rejected with error |
| Zero interval | Rejected with error |
| Rollover | Flagged for operator review |

---

## Validation Test Locations

| Module | Test Location |
| --- | --- |
| Gas measurement | `features/engineering-gas-measurement/validation/` |
| Gas capability | `features/engineering-capabilities/gas-measurement/validation.ts` |
| Production readiness | `features/production-readiness/` (registry validation) |
| System validation | `features/system-validation/` |

---

## Validation Workflow

```
Draft Formula
    ↓ Unit Test Pass
Verified
    ↓ Engineering Validation Pass
Approved
    ↓ FAT/SAT Pass
Production
    ↓ Drift Detected
Review → Revise or Deprecate
```

---

## Non-Production Formula Rules

- **Draft** (FMT-DOM-*, FMT-EVR-008/009/010): No production alarms, no executive KPI binding
- **Verified**: Engineering validated but not yet SAT approved
- **Deprecated**: Maintained for historical reports only; no new consumers

---

## Validation Documentation Requirements

Each Production formula must have:

1. Minimum 3 unit test cases documented
2. Reference calculation worksheet (engineering sign-off)
3. Known limitation list (Volume 08)
4. Input validation rules (Volume 05)
