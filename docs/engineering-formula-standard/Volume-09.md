# Volume 09 — Engineering Confidence Model

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2

---

## Purpose

Every formula result carries a confidence classification based on input data quality and source type.

---

## Confidence Levels

| Level | Definition | Typical Source |
| --- | --- | --- |
| **High** | All required inputs measured and validated | SCADA, calibrated totalizer, laboratory |
| **Medium** | One or more optional inputs estimated | Mixed measured/estimated |
| **Low** | Significant inputs unavailable or virtual | Virtual instrument, design defaults |

---

## Confidence Source Types

| Source Type | Code | Description |
| --- | --- | --- |
| Measured | `M` | Direct instrument reading within calibration period |
| Calculated | `C` | Derived from other measured values via registered formula |
| Estimated | `E` | Engineering estimate or correlated proxy |
| Virtual | `V` | No direct measurement; model-based |
| Laboratory | `L` | Laboratory analysis sample |
| Inspection | `I` | Operator visual/manual inspection |

---

## Confidence Calculation Methodology

```
Base Confidence = MIN(input confidence levels)

If any Required input = Virtual:
    Confidence = Low

If any Required input = Estimated:
    Confidence = max(Low, computed − 1 tier)

If all Required inputs = Measured or Calculated:
    Confidence = High

If Optional inputs missing:
    Confidence = Medium (no penalty if formula executes)
```

### Discipline Capability Confidence

```
Variable Coverage = availableVars / totalRequiredVars × 100
Confidence Penalty = max(0, 100 − coverage)
Performance Score = clamp(PI − penalty × 0.1, 0, 100)
```

Implemented in discipline capability `formula.ts` files (FMT-MTA-001 through FMT-MTA-004).

---

## Formula Confidence Register (Selected)

| Formula ID | Default Confidence | Confidence Source |
| --- | --- | --- |
| FMT-GAS-001 | High | Measured (totalizer) |
| FMT-GAS-004 | High | Calculated (AGA8-G2) |
| FMT-BLR-001 | Medium–High | Calculated (depends on enthalpy source) |
| FMT-WTR-001 | Medium | Laboratory/Manual conductivity |
| FMT-DSC-* | Medium | Calculated (composite index) |
| FMT-EVR-008 | Low | Virtual (O₂ function placeholder) |
| FMT-EVR-009 | Low | Virtual (stack loss estimate) |
| FMT-DOM-* | Low | Not implemented |

---

## Confidence Propagation Rules

1. Downstream formula confidence ≤ minimum upstream confidence
2. Executive KPIs require High or Medium confidence for primary display
3. Low confidence results display with warning badge
4. Findings from Low confidence formulas require manual verification flag

---

## Gas Measurement Confidence Chain

| Step | Formula | Confidence |
| --- | --- | --- |
| Operator entry | GAS.METER.TOTALIZER.VB | High (Measured) |
| Usage delta | FMT-GAS-001 | High (Calculated) |
| Volume conversion | FMT-GAS-004/005 | High (Calculated, AGA8-G2) |
| Fuel energy | FMT-GAS-007 | Medium (HHV from config) |
| Boiler efficiency | FMT-BLR-001 | Medium (enthalpy dependency) |

---

## Confidence in Evidence Chain

Gas evidence chain (`gas-evidence-chain.ts`) attaches confidence per step. Each step records:

- `formula`
- `variables`
- `confidence` (high/medium/low)
- `source` (instrument/engine name)
