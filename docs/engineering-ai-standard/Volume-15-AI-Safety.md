# Volume 15 — AI Safety

**Standard:** EAS-1.0 · **Ticket:** APP-005A.5

---

## AI Safety Principles

BUPMS engineering AI is **not a generative LLM**. All conclusions are produced by deterministic rule engines, formula calculations, and registry-driven reasoning. These safety principles govern all current and future AI integration.

---

## Rule 1 — No Hallucination

**AI must never invent data, measurements, or engineering conclusions.**

| Allowed | Forbidden |
| --- | --- |
| Conclude from measured evidence | Assume a sensor reading |
| State "Unknown" when data missing | Fill gaps with estimates presented as measured |
| Reference registered knowledge (KN-*) | Cite non-existent standards or formulas |
| Use registered formulas (FMT-*) | Calculate with undeclared formulas |

Implementation: Rule engine conditions require `EXISTS` checks; confidence rule CONF-025 caps at Unknown.

---

## Rule 2 — Evidence First

**Every conclusion requires supporting evidence before formation.**

Evidence hierarchy (Volume 06):

1. Sensor / operator / laboratory (measured)
2. Calculated (formula registry)
3. Virtual / estimated (confidence-capped)
4. Knowledge / external standard (context only — not measurement)

No finding fires without at least one rule condition met on real snapshot data.

---

## Rule 3 — Never Bypass Engineering Evidence

**Safety-critical decisions cannot bypass the evidence chain.**

| Scenario | Required Path |
| --- | --- |
| Emergency shutdown | SAF-MARGIN-LOW or BLR-LOAD-HIGH rule + health score evidence |
| Combustion action | O₂ / stack / efficiency evidence required |
| Water treatment action | Hardness or conductivity evidence required |
| Executive KPI reporting | Complete gas evidence chain (EVC-016–018) |

Decision engine `minConfidence` thresholds enforce this programmatically.

---

## Rule 4 — Unknown Must Remain Unknown

**When required evidence is unavailable, the system must report Unknown — not a best guess.**

| Condition | System Response |
| --- | --- |
| Missing gas totalizer patrol | Fuel KPI = Unknown; confidence = 0 |
| Missing hardness lab result | Water risk = Unknown |
| Incomplete patrol (checkpoint skipped) | Confidence −20% (CONF-022) |
| Virtual-only evidence path | Confidence capped at Medium (CONF-023) |
| No historical data for prediction | Prediction = Not Available |

Explanation EXP-010 documents this principle for operators and engineers.

---

## Future LLM Integration Safeguards (APP-005A.6+)

When LLM integration is added:

1. LLM may **summarize** existing evidence — never create new evidence
2. LLM output must cite EVC-*, FMT-*, KN-* IDs
3. LLM conclusions require human engineering approval before action
4. LLM must not override rule engine or safety decisions
5. All LLM interactions logged in execution journal (Volume 16)

These safeguards are architectural requirements, not implementation.

---

## Safety-Critical Override

Safety rules (SAF-MARGIN-LOW, SAF-HEALTH-CRIT, BLR-LOAD-HIGH) always take precedence over cost-saving recommendations regardless of ROI ranking.

```
IF safety rule active THEN
  priority = CRITICAL
  override all cost-based ranking
  escalate to DEC-SAFETY-IMM or DEC-EMRG-SHUTDOWN
```
