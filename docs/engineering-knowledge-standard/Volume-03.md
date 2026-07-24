# Volume 03 — Engineering Knowledge Sources

**Standard:** EKS-1.0 · **Ticket:** APP-005A.3

---

## Source Authority Hierarchy

1. **Regulatory / Code** — ASME, NFPA, API
2. **International Standard** — ISO, AGA, IF97
3. **OEM Manual** — Dresser, miniELCOR, Riello, Kenuo
4. **Plant SOP / Company Standard** — BLR-*, WTR-*, OPS-*
5. **Commissioning / Field Validation** — FAT, SAT, APP-004I
6. **Engineering Experience** — Plant A RC1 lessons
7. **Research / Handbook** — EPRI, DOE, Spirax Sarco

No undocumented knowledge permitted in Production lifecycle.

---

## Source Catalog by Standard

| Standard | Knowledge Objects | Primary Use |
| --- | ---: | --- |
| ASME PTC 4 | 85 | Efficiency, heat loss, CoC |
| ASME PTC 30 | 22 | Excess air, flue gas |
| ASME CSD-1 / Section I | 8 | Safety |
| ISO 50001 | 35 | EnPI, energy management |
| ISO 50006 | 12 | Performance indicators |
| ISO 6976 | 15 | Gas calorific values |
| AGA8-G2 | 18 | Gas volume correction |
| IF97 | 6 | Steam enthalpy |
| NFPA 85 / 54 | 6 | Combustion/gas safety |
| Dresser G650 OEM | 4 | Primary gas metering |
| miniELCOR OEM | 4 | Volume conversion |
| Riello RLS-EV OEM | 5 | Burner/FGR |
| Plant SOP | 45 | Operations, patrol |
| Company Standard | 28 | BLR/WTR/OPS/SAF |
| Field Validation | 12 | APP-004I, FAT |
| Engineering Experience | 113 | Plant A, extensions |
| BUPMS Discipline Model | 34 | Capability indices |

---

## Implemented Reference Links (Codebase)

| Code Module | Reference Type |
| --- | --- |
| `seed-knowledge.ts` | ASME, ISO, OEM, BEST_PRACTICE refs per KB |
| `seed-rules.ts` | Company Standard + ASME per rule |
| `seed-recommendations.ts` | ASME PTC 4-3, manufacturer manuals |
| `gas-measurement README` | AGA8-G2, Dresser, miniELCOR |
| `formula-reference.ts` | ASME, ISO standard IDs |
| `engineering-standard.ts` | ASME PTC 4, ISO 50001/50006 |

---

## Missing Source Documentation (Remediation)

| Gap | Knowledge Affected | Action |
| --- | --- | --- |
| Combustion capability READMEs | 11 capabilities | APP-005A.4 |
| Water treatment failure modes in README | 10 capabilities | APP-005A.4 |
| Company Standard BLR-* document bodies | 8 references | External SOP import |
| IF97 enthalpy lookup registration | FMT-BLR-001 | APP-005A.3→formula link |
