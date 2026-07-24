# Volume 04 — Engineering Formula Reference

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2

---

## Purpose

Every formula must cite an authoritative engineering source. No undocumented formulas are permitted in production.

---

## Reference Standard Catalog

| Standard ID | Name | Organization | Used By (count) |
| --- | --- | --- | ---: |
| ASME PTC 4 | Fired Steam Generators | ASME | 42 |
| ASME PTC 4.1 | Direct Method Efficiency | ASME | 8 |
| ASME PTC 30 | Flue Gas Analysis | ASME | 12 |
| ASME PTC 4-4 | Uncertainty Analysis | ASME | 2 |
| IF97 | IAPWS Steam Properties | IAPWS | 6 |
| ISO 50001 | Energy Management Systems | ISO | 18 |
| ISO 50006 | Energy Performance Indicators | ISO | 4 |
| ISO 6976 | Natural Gas Calorific Values | ISO | 8 |
| AGA8-G2 | Gas Compressibility | AGA | 14 |
| ISO 5167 | Flow Measurement | ISO | 2 |
| Dresser G650 OEM | Gas Meter Specification | Dresser | 4 |
| miniELCOR OEM | Volume Converter Manual | Honeywell/Elster | 4 |
| Riello RLS-EV | Burner Manual | Riello | 2 |
| BUPMS Discipline Model | Internal capability indices | BUPMS | 34 |
| BUPMS Health Model | Health scoring | BUPMS | 6 |
| Plant Standard BLR-* | Company boiler standards | BUPMS Operations | 8 |
| Plant Standard WTR-* | Company water treatment standards | BUPMS Operations | 6 |
| Plant Standard OPS-* | Company operating procedures | BUPMS Operations | 4 |
| Plant Standard SAF-* | Safety standards | BUPMS Operations | 2 |
| Generic Engineering | Statistical/mathematical | SI/NIST | 12 |

---

## Reference Requirements by Formula Tier

| Tier | Minimum References |
| --- | --- |
| Thermodynamic (Tier 1) | ASME PTC 4 + IF97 or steam tables |
| Gas Measurement | AGA8-G2 + OEM meter/converter manual |
| Combustion | ASME PTC 30 + burner OEM where applicable |
| Water Treatment | ASME + plant water treatment SOP |
| Energy/Economics | ISO 50001 / ISO 50006 |
| Discipline Indices | BUPMS Discipline Model + underlying ASME formula |
| Virtual Instrument | Generic + source data standard |

---

## Metadata Cross-Reference

`domain/metadata/formula-reference.ts` registers 5 core references:

| Metadata ID | Formula ID | Standard |
| --- | --- | --- |
| boiler-efficiency-direct | FMT-BLR-001, FMT-REF-001 | ASME PTC 4 |
| specific-gas-consumption | FMT-CAP-002, FMT-REF-002 | ISO 50001 |
| cycles-of-concentration | FMT-WTR-001, FMT-REF-003 | ASME PTC 4 |
| excess-air | FMT-CMB-001, FMT-REF-004 | ASME PTC 30 |
| enpi | FMT-ENR-008, FMT-REF-005 | ISO 50006 |

`domain/metadata/engineering-formula-traceability.ts` provides traceability chains for capabilities.

---

## Reference Documentation Rules

1. Primary standard is mandatory; secondary references optional.
2. OEM manuals required when formula uses vendor-specific constants.
3. Plant Standards (Company SOP) required for operator collection formulas.
4. Research papers require peer review before production approval.
5. All references must include revision/year where applicable.

---

## Undocumented Formula Remediation

| Gap | Remediation |
| --- | --- |
| 34 discipline index formulas | Classified under BUPMS Discipline Model v1.0 |
| 26 domain stubs | Reference assigned; implementation pending |
| 3 EVR draft derived vars | Pending ASME PTC 30 / PTC 4 binding |
