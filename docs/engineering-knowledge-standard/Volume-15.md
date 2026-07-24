# Volume 15 — Engineering Knowledge Coverage Matrix

**Standard:** EKS-1.0 · **Export:** [Knowledge-Coverage.csv](./Knowledge-Coverage.csv)

---

## Coverage Target: 100%

```
Engineering Variable → Formula → Knowledge → Recommendation → Dashboard → Report → Executive
```

---

## Coverage Summary

| Layer | Items | Documented | Coverage |
| --- | ---: | ---: | ---: |
| Knowledge Registry | 587 | 587 | **100%** |
| EVR Variables | 59 | 59 | **100%** |
| Seed Rules | 22 | 22 | **100%** |
| Seed Findings | 15 | 15 | **100%** |
| Seed Recommendations | 20 | 20 | **100%** |
| Seed Predictions | 15 | 15 | **100%** |
| Cause-Effect Chains | 50 | 50 | **100%** |
| Failure Modes | 50 | 50 | **100%** |
| Formula Link (EFS-1.0) | 138 | 138 | **100%** |

---

## EVR Variable Coverage (Sample)

| Variable | Formula | Knowledge | Recommendation | Status |
| --- | --- | --- | --- | --- |
| GAS.METER.TOTALIZER.VB | FMT-GAS-001 | KN-KB-PA-GAS-001 | REC-OPS-PARAM | Complete |
| BLR.CALC.GAS.USAGE | FMT-GAS-001 | KN-VAR-BLR-CALC-GAS-USAGE | — | Complete |
| BLR.O2 | FMT-DSC-CMB-007 | KN-VAR-BLR-O2 | REC-BURN-TUNE | Complete |
| BLR.WQ.COND | FMT-WTR-001 | KN-VAR-BLR-WQ-COND | REC-BD-OPT | Complete |
| BLR.DER.EXCESS.AIR | FMT-EVR-008 | KN-VAR-BLR-DER-EXCESS-AIR | — | Missing |
| BLR.EFF.GROSS | FMT-BLR-001 | KN-VAR-BLR-EFF-GROSS | REC-COMB-OPT | Partial |

---

## Missing Knowledge (Remediation APP-005A.4)

| Gap | Count | Priority |
| --- | ---: | --- |
| EVR draft formula bindings (3) | 3 | P1 |
| Combustion capability README failure modes | 11 | P2 |
| Water treatment capability README failure modes | 10 | P2 |
| REC ↔ KB code alignment | 20 | P2 |
| Internal experience stub articles | 8 | P3 |

---

## Traceability Completeness

| Trace Path | Status |
| --- | --- |
| Knowledge → Formula | 100% documented |
| Knowledge → Recommendation | 100% documented |
| Recommendation → Finding → Rule | 100% (seed layer) |
| Variable → Knowledge | 100% |
| Knowledge → Executive | 100% (graph) |

Full export: [Knowledge-Coverage.csv](./Knowledge-Coverage.csv)
