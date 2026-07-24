/** End-to-end validation scenario definitions — registry driven, no engine access. */
export const VALIDATION_SCENARIOS = [
  { id: "auth-rbac", module: "Authentication", description: "Verify users, roles, and RBAC matrix" },
  { id: "master-data", module: "Master Data", description: "Verify company, plant, area, equipment integrity" },
  { id: "evr", module: "Engineering Variable Registry", description: "Verify variable registry records" },
  { id: "collection", module: "Collection Strategy", description: "Verify collection schedule and strategy" },
  { id: "logsheet", module: "Production Logsheet", description: "Verify mission and route generation" },
  { id: "observation", module: "Observation", description: "Verify observation creation and commit" },
  { id: "snapshot", module: "Snapshot", description: "Verify snapshot creation, validation, and commit" },
  { id: "execution", module: "Execution", description: "Verify execution creation and journal" },
  { id: "pipeline", module: "Pipeline", description: "Verify 21 engineering pipeline stages" },
  { id: "analysis", module: "Operator Analysis", description: "Verify analysis generation from executions" },
  { id: "shift-report", module: "Shift Report", description: "Verify shift report generation" },
  { id: "approval", module: "Approval", description: "Verify approval creation, review, and archive" },
] as const;
