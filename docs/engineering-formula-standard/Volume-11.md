# Volume 11 — Formula Governance

**Standard:** EFS-1.0 · **Ticket:** APP-005A.2  
**Export:** [Formula-Governance.csv](./Formula-Governance.csv)

---

## Purpose

Define formula lifecycle, ownership, revision, approval, and change management.

---

## Formula Lifecycle States

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Verified: Engineering review
    Verified --> Approved: Governance approval
    Approved --> Production: FAT/SAT pass
    Production --> Deprecated: Superseded
    Deprecated --> Archived: Retired
    Production --> Verified: Revision required
```

| State | Description | Allowed Consumers |
| --- | --- | --- |
| **Draft** | Registered, not validated | Development only |
| **Verified** | Engineering validated | Internal testing |
| **Approved** | Governance approved | Pre-production |
| **Production** | Live in plant operations | All registered consumers |
| **Deprecated** | Superseded by newer version | Historical reports only |
| **Archived** | Retired, no execution | Audit trail only |

---

## Ownership Matrix

| Owner | Responsibility | Formula Range |
| --- | --- | --- |
| Boiler Engineering | Thermodynamic, heat transfer, boiler KPIs | FMT-BLR-*, FMT-HTL-* |
| Combustion Engineering | Combustion, emissions, excess air | FMT-CMB-*, FMT-DSC-CMB-* |
| Water Treatment | CoC, blowdown, softener, chemical | FMT-WTR-*, FMT-DSC-WTR-* |
| Energy Engineering | EnPI, cost, fuel, gas measurement | FMT-ENR-*, FMT-GAS-* |
| Discipline Engineering | Capability indices, discipline scores | FMT-DSC-*, FMT-DSC-SCR-* |
| EVR Engineering | Variable bindings, derived EVR formulas | FMT-EVR-* |
| Platform Engineering | Utilities, unit conversion, meta | FMT-UTL-*, FMT-UCV-*, FMT-MTA-* |
| Domain Engineering | Domain layer migration | FMT-DOM-* |
| Metadata Engineering | Reference catalog entries | FMT-REF-* |

---

## Revision Process

1. **Change Request** — APP-005 governance ticket with formula ID and rationale
2. **Impact Analysis** — Downstream consumers from Volume 06/07
3. **Version Increment** — Semantic version bump (patch/minor/major)
4. **Validation** — Re-run Volume 10 validation levels
5. **Approval** — Owner + Lead Architect sign-off
6. **Registry Update** — Formula-Registry.csv and runtime registry alignment

---

## Version Semantics

| Change Type | Version Bump | Example |
| --- | --- | --- |
| Typo in documentation | Patch (1.0.0 → 1.0.1) | Description fix |
| Input added (optional) | Minor (1.0.0 → 1.1.0) | Add humidity correction |
| Equation change | Major (1.0.0 → 2.0.0) | Change efficiency method |

---

## Change Management Rules

1. No equation change without engineering review
2. No production formula deprecation without 90-day notice
3. Runtime registry must match EFS registry within one release cycle
4. Breaking changes require ADR if architecture impact
5. Emergency fixes (safety) may bypass SAT with documented waiver

---

## Approval Authority

| Change Scope | Approver |
| --- | --- |
| Draft → Verified | Formula Owner |
| Verified → Approved | Principal Boiler Engineering Architect |
| Approved → Production | Lead Software Architect + Operations Manager |
| Production revision | Both engineering and software architects |
| Deprecation | Engineering Program Board |

---

## Current Governance Summary

| Lifecycle | Count |
| --- | ---: |
| Production | 112 |
| Verified | 4 |
| Draft | 22 |
| Deprecated | 0 |
| Archived | 0 |

Full records: [Formula-Governance.csv](./Formula-Governance.csv)
