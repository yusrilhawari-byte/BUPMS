# Volume 12 — Engineering Language

**Standard:** EAS-1.0 · **Ticket:** APP-005A.5

---

## Approved Terminology

All AI-generated text must use approved engineering terminology. No colloquial, ambiguous, or non-engineering language in conclusions.

---

## Operator Wording

Used in: production logsheet, patrol UI, operator-analysis panel.

| Use | Approved Term | Avoid |
| --- | --- | --- |
| Fuel reading | "Gas totalizer reading (Nm³)" | "Gas meter number" |
| Efficiency | "Boiler efficiency (%)" | "How well boiler runs" |
| Water quality | "Outlet hardness (ppm)" | "Water is bad" |
| Combustion | "O₂ reading (%)" | "Air level" |
| Action needed | "Inspection required" | "Something wrong" |
| Status | NORMAL / WARNING / CRITICAL | OK / Bad / Really bad |

**Tone:** Direct, imperative, checkpoint-oriented.

Example: *"Gas totalizer at checkpoint 9 reads 12,450 Nm³. Record for fuel calculation."*

---

## Supervisor Wording

Used in: shift report, supervisor review, situation awareness.

| Use | Approved Term | Avoid |
| --- | --- | --- |
| Finding | "Engineering finding: [FND-XXX]" | "Problem detected" |
| Trend | "Degrading over [window]" | "Getting worse" |
| Priority | "HIGH priority — action within [timeframe]" | "Urgent" (without timeframe) |
| Team action | "Schedule [REC-XXX] during next window" | "Fix it soon" |

**Tone:** Operational, time-bound, team-directed.

Example: *"Finding FND-COMB-DEG active on BLR-001. Recommend REC-BURN-TUNE during next available shift. Estimated 4% fuel saving."*

---

## Executive Wording

Used in: executive dashboard, executive decision card, fleet intelligence.

| Use | Approved Term | Avoid |
| --- | --- | --- |
| Cost impact | "Annual fuel cost impact: [amount]" | "Losing money" |
| Saving | "Estimated annual saving: [amount] ([X%])" | "Could save a lot" |
| Risk | "Risk score [X] — [category]" | "Dangerous situation" |
| Decision | "Approve [DEC-XXX]: [title]" | "We should do something" |
| KPI | "Specific fuel consumption (Nm³/ton)" | "Fuel efficiency number" |
| CO₂ | "CO₂ reduction potential: [kg/year]" | "Greener operation" |

**Tone:** Business-quantified, ROI-focused, decision-oriented.

Example: *"Combustion optimization (REC-COMB-OPT) offers estimated annual saving of 45,000 with 78% confidence. Approve DEC-FUEL-SAVE for implementation within 2 weeks."*

---

## Engineering Wording

Used in: engineering approval, system validation, technical reports.

| Use | Approved Term |
| --- | --- |
| Root cause | "RCA-[XXX]: [hypothesis] — confidence [X%]" |
| Formula | "FMT-[XXX]: [calculation with inputs]" |
| Standard reference | "Per ASME PTC 4 / ISO 50001 / Company Standard [XXX]" |
| Evidence | "Supporting: [EVC-XXX]; Contradicting: [EVC-XXX]" |
| Verification | "Post-action verification: [template ID]" |

**Tone:** Precise, referenced, auditable.

---

## Discipline Vocabulary

| Discipline | Key Terms |
| --- | --- |
| Combustion | excess air, O₂ trim, AFR, FGR damper, burner tuning |
| Heat transfer | stack loss, economizer ΔT, fouling, radiation loss |
| Water treatment | hardness, CoC, blowdown, conductivity, deaerator |
| Steam | SFC, steam trap, condensate return, header pressure |
| Energy | EnPI, specific gas, fuel cost, daily energy KPI |
| Safety | health score, safety margin, trip, lockout |

All terms align with EVR variable names and EKS knowledge articles.
