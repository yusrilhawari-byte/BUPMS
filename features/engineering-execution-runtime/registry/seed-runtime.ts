import {
  DEFAULT_STATE_TRANSITIONS,
  DEFAULT_MAX_RETRY_ATTEMPTS,
  DEFAULT_RETRY_BACKOFF_HOURS,
  DEFAULT_SYNC_INTERVAL_HOURS,
} from "@/features/engineering-execution-runtime/constants/execution-runtime-config";
import {
  ExecutionState,
  type RuntimeTemplate,
} from "@/features/engineering-execution-runtime/types/execution-runtime.types";

/** Creates a runtime template for an automation code. */
function createRuntimeTemplate(
  id: string,
  automationCode: string,
  title: string,
  queueBucket: RuntimeTemplate["defaultQueueBucket"],
  maxRetry = DEFAULT_MAX_RETRY_ATTEMPTS
): RuntimeTemplate {
  return {
    id,
    code: `RT-${automationCode.replace("AUTO-", "")}`,
    title: `${title} Runtime`,
    description: `Execution runtime template for ${automationCode}.`,
    automationCodes: [automationCode],
    defaultQueueBucket: queueBucket,
    initialState: ExecutionState.QUEUED,
    maxRetryAttempts: maxRetry,
    retryBackoffHours: DEFAULT_RETRY_BACKOFF_HOURS,
    syncIntervalHours: DEFAULT_SYNC_INTERVAL_HOURS,
    allowedTransitions: DEFAULT_STATE_TRANSITIONS,
    tags: ["runtime", automationCode.toLowerCase()],
  };
}

/** 35 seed runtime templates mapped to automation codes. */
export const SEED_RUNTIME_TEMPLATES: RuntimeTemplate[] = [
  createRuntimeTemplate("rt-001", "AUTO-EMRG-SHUTDOWN", "Emergency Shutdown", "SHUTDOWN", 1),
  createRuntimeTemplate("rt-002", "AUTO-SAFETY-COMB", "Combustion Safety", "IMMEDIATE", 2),
  createRuntimeTemplate("rt-003", "AUTO-BURN-TUNE", "Burner Tuning", "PLANNED", 2),
  createRuntimeTemplate("rt-004", "AUTO-TUBE-CLEAN", "Tube Cleaning", "SHUTDOWN", 2),
  createRuntimeTemplate("rt-005", "AUTO-HEAT-REC-INST", "Heat Recovery Installation", "SHUTDOWN", 2),
  createRuntimeTemplate("rt-006", "AUTO-STM-LEAK-REP", "Steam Leak Repair", "TODAY", 2),
  createRuntimeTemplate("rt-007", "AUTO-TRAP-INSP", "Steam Trap Inspection", "PLANNED", 2),
  createRuntimeTemplate("rt-008", "AUTO-AFR-CAL", "AFR Calibration", "PLANNED", 2),
  createRuntimeTemplate("rt-009", "AUTO-ECO-CLEAN", "Economizer Cleaning", "SHUTDOWN", 2),
  createRuntimeTemplate("rt-010", "AUTO-BD-OPT", "Blowdown Optimization", "PLANNED", 2),
  createRuntimeTemplate("rt-011", "AUTO-WTR-TREAT", "Water Treatment", "PLANNED", 2),
  createRuntimeTemplate("rt-012", "AUTO-COMB-OPT-PROG", "Combustion Optimization", "PLANNED", 2),
  createRuntimeTemplate("rt-013", "AUTO-FUEL-SAMPLE", "Fuel Sampling", "PLANNED", 1),
  createRuntimeTemplate("rt-014", "AUTO-LOAD-DISPATCH", "Load Dispatch", "IMMEDIATE", 2),
  createRuntimeTemplate("rt-015", "AUTO-COND-REC-IMP", "Condensate Recovery", "PLANNED", 2),
  createRuntimeTemplate("rt-016", "AUTO-DRAFT-FAN-PM", "Draft Fan PM", "PLANNED", 2),
  createRuntimeTemplate("rt-017", "AUTO-NOZZLE-REPL", "Nozzle Replacement", "SHUTDOWN", 2),
  createRuntimeTemplate("rt-018", "AUTO-INSUL-UPG", "Insulation Upgrade", "PLANNED", 2),
  createRuntimeTemplate("rt-019", "AUTO-FW-SYSTEM", "Feedwater System", "PLANNED", 2),
  createRuntimeTemplate("rt-020", "AUTO-STACK-MONITOR", "Stack Monitoring", "PLANNED", 2),
  createRuntimeTemplate("rt-021", "AUTO-PM-PROGRAM", "PM Program", "PLANNED", 1),
  createRuntimeTemplate("rt-022", "AUTO-OUTAGE-PLAN", "Outage Planning", "SHUTDOWN", 1),
  createRuntimeTemplate("rt-023", "AUTO-OPS-PARAM", "Operations Parameter", "IMMEDIATE", 2),
  createRuntimeTemplate("rt-024", "AUTO-ENV-STACK", "Environmental Stack", "PLANNED", 2),
  createRuntimeTemplate("rt-025", "AUTO-DEFERRED-MAINT", "Deferred Maintenance", "DEFERRED", 2),
  createRuntimeTemplate("rt-026", "AUTO-RELIABILITY-AUDIT", "Reliability Audit", "PLANNED", 1),
  createRuntimeTemplate("rt-027", "AUTO-RESOURCE-AUDIT", "Resource Audit", "PLANNED", 1),
  createRuntimeTemplate("rt-028", "AUTO-SAFETY-LOTO-AUDIT", "LOTO Safety Audit", "PLANNED", 2),
  createRuntimeTemplate("rt-029", "AUTO-PROD-PROTECT", "Production Protection", "IMMEDIATE", 2),
  createRuntimeTemplate("rt-030", "AUTO-COST-SAVE-IMP", "Cost Saving Implementation", "PLANNED", 2),
  createRuntimeTemplate("rt-031", "AUTO-ENERGY-AUDIT", "Energy Audit", "PLANNED", 1),
  createRuntimeTemplate("rt-032", "AUTO-ELEC-ISOLATION", "Electrical Isolation", "TODAY", 1),
  createRuntimeTemplate("rt-033", "AUTO-SOOTBLOWER-SVC", "Sootblower Service", "PLANNED", 2),
  createRuntimeTemplate("rt-034", "AUTO-STACK-ANALYSIS", "Stack Analysis", "PLANNED", 2),
  createRuntimeTemplate("rt-035", "AUTO-RISK-MONITOR", "Risk Monitoring", "IMMEDIATE", 2),
];
