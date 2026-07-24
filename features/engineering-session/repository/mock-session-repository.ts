import { SESSION_STORAGE_KEY } from "@/features/engineering-session/constants/session-config";
import {
  DEFAULT_AREA_ID,
  DEFAULT_PLANT_ID,
  DEFAULT_SHIFT_ID,
} from "@/features/identity";
import type { SessionRepository } from "@/features/engineering-session/repository/session-repository.interface";
import type { CreateSessionInput, EngineeringSession } from "@/features/engineering-session/types";
import {
  createAuditEntry,
  createTimelineEvent,
  generateSessionId,
} from "@/features/engineering-session/utils/session-utils";
import { buildInitialValues } from "@/features/digital-logsheet/services/template-engine";
import { BOILER_DAILY_LOGSHEET_TEMPLATE } from "@/features/digital-logsheet/templates";

const memoryStore = new Map<string, EngineeringSession>();

const SEED_TIMESTAMPS = {
  seed001Created: "2026-07-12T13:55:00.000Z",
  seed001Updated: "2026-07-14T12:55:00.000Z",
  seed001Submitted: "2026-07-14T12:55:00.000Z",
  seed001Evidence: "2026-07-14T11:55:00.000Z",
  seed002Created: "2026-07-09T13:55:00.000Z",
  seed002Updated: "2026-07-13T13:55:00.000Z",
  seed002Submitted: "2026-07-12T13:55:00.000Z",
  seed002Approved: "2026-07-13T13:55:00.000Z",
  seed003Created: "2026-07-04T13:55:00.000Z",
  seed003Updated: "2026-07-11T13:55:00.000Z",
  seed003Submitted: "2026-07-10T13:55:00.000Z",
  seed003Approved: "2026-07-10T19:55:00.000Z",
  seed003Closed: "2026-07-11T13:55:00.000Z",
} as const;

function seedSessions(): EngineeringSession[] {
  const baseValues = buildInitialValues(BOILER_DAILY_LOGSHEET_TEMPLATE);

  return [
    {
      id: "es-seed-001",
      plant: "Plant A — Utility Boiler House",
      area: "Boiler House",
      boiler: "Boiler B",
      boilerId: "BLR-B-002",
      shift: "Day Shift A",
      operator: "Operator — Shift A",
      supervisor: "Supervisor — Utility",
      plantId: DEFAULT_PLANT_ID,
      areaId: DEFAULT_AREA_ID,
      shiftId: DEFAULT_SHIFT_ID,
      status: "submitted",
      createdAt: SEED_TIMESTAMPS.seed001Created,
      updatedAt: SEED_TIMESTAMPS.seed001Updated,
      submittedAt: SEED_TIMESTAMPS.seed001Submitted,
      content: {
        logsheet: {
          templateId: BOILER_DAILY_LOGSHEET_TEMPLATE.id,
          values: baseValues,
          lastSavedAt: SEED_TIMESTAMPS.seed001Updated,
        },
        issues: [
          {
            id: "issue-1",
            title: "Excess O₂ on Boiler B",
            severity: "high",
            status: "investigating",
          },
        ],
        recommendations: [
          {
            id: "rec-1",
            title: "Reduce excess O₂ setpoint",
            priority: "P1",
            owner: "Combustion Engineer",
          },
        ],
        evidence: [
          {
            id: "ev-1",
            title: "Combustion signal snapshot",
            source: "Operator Logsheet",
            capturedAt: SEED_TIMESTAMPS.seed001Evidence,
          },
        ],
        timeline: [
          createTimelineEvent(
            "draft-created",
            "Draft Created",
            "Operator — Shift A",
            "operator",
            undefined,
            { id: "evt-seed-001-draft", timestamp: SEED_TIMESTAMPS.seed001Created }
          ),
          createTimelineEvent(
            "submitted",
            "Submitted for Approval",
            "Operator — Shift A",
            "operator",
            undefined,
            { id: "evt-seed-001-submit", timestamp: SEED_TIMESTAMPS.seed001Submitted }
          ),
        ],
        actions: [
          {
            id: "act-1",
            title: "Verify air damper response",
            owner: "Operator — Shift A",
            window: "Today",
            status: "pending",
          },
        ],
        supervisorNotes: "",
        engineerNotes: "",
        attachments: [{ id: "att-1", name: "Shift handover photo", placeholder: true }],
        knowledgeReferences: [
          { id: "kb-1", title: "Boiler B O₂ tuning procedure", placeholder: true },
        ],
      },
      auditTrail: [
        createAuditEntry("Operator — Shift A", "operator", "create", undefined, {
          id: "audit-seed-001-create",
          timestamp: SEED_TIMESTAMPS.seed001Created,
        }),
        createAuditEntry("Operator — Shift A", "operator", "submit", undefined, {
          id: "audit-seed-001-submit",
          timestamp: SEED_TIMESTAMPS.seed001Submitted,
        }),
      ],
    },
    {
      id: "es-seed-002",
      plant: "Plant A — Utility Boiler House",
      area: "Boiler House",
      boiler: "Boiler A",
      boilerId: "BLR-A-001",
      shift: "Day Shift B",
      operator: "Operator — Shift B",
      supervisor: "Supervisor — Utility",
      plantId: DEFAULT_PLANT_ID,
      areaId: DEFAULT_AREA_ID,
      shiftId: DEFAULT_SHIFT_ID,
      status: "approved",
      createdAt: SEED_TIMESTAMPS.seed002Created,
      updatedAt: SEED_TIMESTAMPS.seed002Updated,
      submittedAt: SEED_TIMESTAMPS.seed002Submitted,
      approvedAt: SEED_TIMESTAMPS.seed002Approved,
      content: {
        logsheet: {
          templateId: BOILER_DAILY_LOGSHEET_TEMPLATE.id,
          values: { ...baseValues, "boiler-unit": "blr-a", "steam-flow": 44.2 },
          lastSavedAt: SEED_TIMESTAMPS.seed002Submitted,
        },
        issues: [],
        recommendations: [],
        evidence: [],
        timeline: [
          createTimelineEvent("draft-created", "Draft Created", "Operator — Shift B", "operator", undefined, {
            id: "evt-seed-002-draft",
            timestamp: SEED_TIMESTAMPS.seed002Created,
          }),
          createTimelineEvent("submitted", "Submitted", "Operator — Shift B", "operator", undefined, {
            id: "evt-seed-002-submit",
            timestamp: SEED_TIMESTAMPS.seed002Submitted,
          }),
          createTimelineEvent("approved", "Approved", "Supervisor — Utility", "supervisor", undefined, {
            id: "evt-seed-002-approve",
            timestamp: SEED_TIMESTAMPS.seed002Approved,
          }),
        ],
        actions: [],
        supervisorNotes: "Approved — stable operation.",
        engineerNotes: "",
        attachments: [],
        knowledgeReferences: [],
      },
      auditTrail: [
        createAuditEntry("Operator — Shift B", "operator", "create", undefined, {
          id: "audit-seed-002-create",
          timestamp: SEED_TIMESTAMPS.seed002Created,
        }),
        createAuditEntry("Operator — Shift B", "operator", "submit", undefined, {
          id: "audit-seed-002-submit",
          timestamp: SEED_TIMESTAMPS.seed002Submitted,
        }),
        createAuditEntry("Supervisor — Utility", "supervisor", "approve", undefined, {
          id: "audit-seed-002-approve",
          timestamp: SEED_TIMESTAMPS.seed002Approved,
        }),
      ],
    },
    {
      id: "es-seed-003",
      plant: "Plant A — Utility Boiler House",
      area: "Boiler House",
      boiler: "Boiler C",
      boilerId: "BLR-C-001",
      shift: "Night Shift A",
      operator: "Operator — Night",
      supervisor: "Supervisor — Utility",
      plantId: DEFAULT_PLANT_ID,
      areaId: DEFAULT_AREA_ID,
      shiftId: DEFAULT_SHIFT_ID,
      status: "closed",
      createdAt: SEED_TIMESTAMPS.seed003Created,
      updatedAt: SEED_TIMESTAMPS.seed003Updated,
      submittedAt: SEED_TIMESTAMPS.seed003Submitted,
      approvedAt: SEED_TIMESTAMPS.seed003Approved,
      closedAt: SEED_TIMESTAMPS.seed003Closed,
      content: {
        logsheet: {
          templateId: BOILER_DAILY_LOGSHEET_TEMPLATE.id,
          values: { ...baseValues, "boiler-unit": "blr-c" },
        },
        issues: [],
        recommendations: [],
        evidence: [],
        timeline: [
          createTimelineEvent("draft-created", "Draft Created", "Operator — Night", "operator", undefined, {
            id: "evt-seed-003-draft",
            timestamp: SEED_TIMESTAMPS.seed003Created,
          }),
          createTimelineEvent("submitted", "Submitted", "Operator — Night", "operator", undefined, {
            id: "evt-seed-003-submit",
            timestamp: SEED_TIMESTAMPS.seed003Submitted,
          }),
          createTimelineEvent("approved", "Approved", "Supervisor — Utility", "supervisor", undefined, {
            id: "evt-seed-003-approve",
            timestamp: SEED_TIMESTAMPS.seed003Approved,
          }),
          createTimelineEvent("closed", "Session Closed", "Supervisor — Utility", "supervisor", undefined, {
            id: "evt-seed-003-close",
            timestamp: SEED_TIMESTAMPS.seed003Closed,
          }),
        ],
        actions: [],
        supervisorNotes: "",
        engineerNotes: "Archived for fleet review.",
        attachments: [],
        knowledgeReferences: [],
      },
      auditTrail: [
        createAuditEntry("Operator — Night", "operator", "create", undefined, {
          id: "audit-seed-003-create",
          timestamp: SEED_TIMESTAMPS.seed003Created,
        }),
        createAuditEntry("Supervisor — Utility", "supervisor", "approve", undefined, {
          id: "audit-seed-003-approve",
          timestamp: SEED_TIMESTAMPS.seed003Approved,
        }),
        createAuditEntry("Supervisor — Utility", "supervisor", "close", undefined, {
          id: "audit-seed-003-close",
          timestamp: SEED_TIMESTAMPS.seed003Closed,
        }),
      ],
    },
  ];
}

function readAll(): EngineeringSession[] {
  if (memoryStore.size > 0) {
    return Array.from(memoryStore.values());
  }

  if (typeof window !== "undefined") {
    try {
      const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as EngineeringSession[];
        parsed.forEach((s) => memoryStore.set(s.id, s));
        return parsed;
      }
    } catch {
      // fall through to seed
    }
  }

  const seeded = seedSessions();
  seeded.forEach((s) => memoryStore.set(s.id, s));
  persistAll(seeded);
  return seeded;
}

function persistAll(sessions: EngineeringSession[]): void {
  sessions.forEach((s) => memoryStore.set(s.id, s));
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessions));
  } catch {
    // memory only
  }
}

function persistOne(session: EngineeringSession): EngineeringSession {
  memoryStore.set(session.id, session);
  persistAll(Array.from(memoryStore.values()));
  return session;
}

export class MockSessionRepository implements SessionRepository {
  findAll(): EngineeringSession[] {
    return readAll();
  }

  findById(id: string): EngineeringSession | null {
    return readAll().find((s) => s.id === id) ?? null;
  }

  save(session: EngineeringSession): EngineeringSession {
    return persistOne(session);
  }

  delete(id: string): void {
    memoryStore.delete(id);
    persistAll(Array.from(memoryStore.values()));
  }
}

let repositoryInstance: SessionRepository | null = null;

export function getSessionRepository(): SessionRepository {
  if (!repositoryInstance) {
    repositoryInstance = new MockSessionRepository();
  }
  return repositoryInstance;
}

export function createEmptySession(input: CreateSessionInput): EngineeringSession {
  const now = new Date().toISOString();
  const baseValues = buildInitialValues(BOILER_DAILY_LOGSHEET_TEMPLATE);

  return {
    ...input,
    id: generateSessionId(),
    status: "draft",
    createdAt: now,
    updatedAt: now,
    content: {
      logsheet: {
        templateId: BOILER_DAILY_LOGSHEET_TEMPLATE.id,
        values: baseValues,
      },
      issues: [],
      recommendations: [],
      evidence: [],
      timeline: [
        createTimelineEvent("draft-created", "Draft Created", input.operator, "operator"),
      ],
      actions: [],
      supervisorNotes: "",
      engineerNotes: "",
      attachments: [],
      knowledgeReferences: [],
    },
    auditTrail: [createAuditEntry(input.operator, "operator", "create")],
  };
}
