# Audit Trail Foundation

## Purpose

Defines the audit trail structure for tracking user actions across BUPMS modules. Required for engineering accountability, regulatory compliance, and operational traceability.

## Audit Entry Fields

| Field | Description |
| --- | --- |
| `userId` / `userName` | Who performed the action |
| `action` | What was done (create, update, delete, acknowledge, export) |
| `module` | Which BUPMS module |
| `timestamp` | When the action occurred |
| `entityType` / `entityId` | What was affected |
| `oldValue` / `newValue` | State before and after change |
| `reason` | Optional justification for the change |

## Future Consumers

| Consumer | Usage |
| --- | --- |
| Settings Module | Configuration change history |
| Alarm System | Acknowledgement and escalation logs |
| JARVIS Engine | Recommendation acceptance/rejection tracking |
| Reports | Audit trail section in compliance reports |
| API Services | Server-side audit persistence |

## Future Flow

```
User Action in Feature Layer
        ↓
   IAuditEntry creation
        ↓
   Audit Service (lib/services/audit — future)
        ↓
   Database persistence (prisma/)
```

## Rules

- All configuration changes must be auditable
- Alarm acknowledgements must record user and timestamp
- Export actions must log what was exported and by whom
- Audit entries are append-only — never modified or deleted
