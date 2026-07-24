# Domain Metadata

## Purpose

Centralized engineering references for all BUPMS calculations. Links formulas to standards, variables, units, and KPI definitions.

## Files

| File | Contents |
| --- | --- |
| `engineering-standard.ts` | ASME, ISO standard references |
| `formula-reference.ts` | Formula names, variables, standard links |
| `kpi-definition.ts` | KPI metadata, direction, threshold links |

## Rules

- Metadata only — no calculations
- Every domain function must have a corresponding `FormulaReference` entry before implementation
- Standards must cite organization, revision, and source

## Consumers

- Domain layer (formula documentation)
- Evidence system (calculation evidence footnotes)
- PDF reports (standard references)
- JARVIS Engine (formula-aware recommendations)
