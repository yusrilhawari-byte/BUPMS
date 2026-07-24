# Evidence Foundation

## Purpose

Defines the evidence package structure for BUPMS engineering decision support. Every KPI, recommendation, and alarm must be backed by traceable evidence.

## Evidence Types

| Type | Interface | Description |
| --- | --- | --- |
| Raw Data | `IEvidenceRawData` | Sensor/tag readings with timestamp |
| Trend | `IEvidenceTrend` | Time-series data supporting analysis |
| Calculation | `IEvidenceCalculation` | Domain formula inputs, result, and standard reference |
| Recommendation | `IEvidenceRecommendation` | JARVIS insight linked to supporting evidence |
| Supporting Document | `IEvidenceDocument` | External PDF, Excel, or image attachments |

## Evidence Package

`IEvidencePackage` groups evidence items for a single engineering decision. Used by:

- Mission Control "View Evidence" actions
- JARVIS recommendation panels
- PDF report evidence sections
- Excel trend workbook attachments

## Future Flow

```
Sensor Data / Domain Calculation
        ↓
   IEvidenceItem creation
        ↓
   IEvidencePackage assembly
        ↓
   PDF / Excel export (shared/export/)
```

## Dependencies

- `domain/metadata/formula-reference.ts` — calculation evidence footnotes
- `shared/config/units.ts` — unit labels on raw data evidence
- `shared/interfaces/` — trend and recommendation UI mapping

## Rules

- Evidence must be immutable once created
- Every recommendation must reference at least one evidence item
- Calculations must include `formulaId` and `standardId` for auditability
