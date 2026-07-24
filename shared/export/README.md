# BUPMS Export Architecture

## Purpose

Defines the export pipeline for engineering reports. No implementation yet — architecture only.

## Export Flow

```
Dashboard / Reports Feature
        ↓
   Domain Layer (domain/)
   Engineering calculations and validated data
        ↓
   Formatter (shared/export/formatter — future)
   Engineering number formatting, unit labels, headers
        ↓
   Exporter (shared/export/{excel,pdf,csv}/)
   Format-specific serialization and file generation
        ↓
   Output File
```

## Module Structure

```
shared/export/
  excel/          Excel workbook generation (future)
  pdf/            PDF report generation (future)
  csv/            CSV data export (future)
  README.md       This document
```

## Rules

- Export logic must never live in React components
- Domain calculations run before formatting
- Formatters use `domain/common` for engineering number formatting
- Exporters consume formatted data structures, not raw UI state

## Future Consumers

| Consumer | Format |
| --- | --- |
| Mission Control | PDF snapshot, CSV KPI export |
| Reports Module | PDF full report, Excel trend workbook |
| JARVIS Engine | PDF evidence package |
| API Services | CSV/Excel bulk download endpoints |

## Dependencies

- `domain/` — calculated values
- `domain/metadata/` — formula references for report footnotes
- `shared/config/units.ts` — unit labels in exported tables
- `shared/evidence/` — evidence package structure for PDF attachments
