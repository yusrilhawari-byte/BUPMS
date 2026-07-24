import type { IInvestigationEvidence } from "@/shared/evidence/investigation-types";

export const BOILER_O2_INVESTIGATION: IInvestigationEvidence = {
  id: "inv-boiler-o2-001",
  issueId: "issue-1",
  title: "Boiler B — Excess O₂ Investigation",
  equipmentName: "Boiler B",
  module: "boiler",
  createdAt: "11 Jul 2026, 17:45",
  observation:
    "Excess oxygen in flue gas on Boiler B has remained above the 3.5% target band for 47 minutes. Steam output is stable at 42.8 t/h while fuel flow has increased 2.6% compared to the previous shift baseline.",
  relatedParameters: [
    { name: "Excess O₂", value: "4.2", unit: "%", status: "warning" },
    { name: "Fuel Flow", value: "2.68", unit: "t/h", status: "warning" },
    { name: "Steam Flow", value: "42.8", unit: "t/h", status: "normal" },
    { name: "Boiler Efficiency", value: "87.2", unit: "%", status: "warning" },
    { name: "Stack Temperature", value: "218", unit: "°C", status: "warning" },
    { name: "Feedwater Temperature", value: "104", unit: "°C", status: "normal" },
  ],
  engineeringExplanation:
    "Elevated excess air increases stack heat loss without proportional gain in steam output. The measured O₂ of 4.2% indicates approximately 15% excess combustion air above the optimal setpoint. Fuel consumption is rising while steam production remains constant, confirming combustion-side inefficiency rather than load variation or heat recovery loss.",
  businessImpact:
    "Estimated fuel overconsumption of 1.2% equates to approximately 32 kg/h additional natural gas usage. At current production rates, this represents an incremental operating cost and reduces overall boiler house efficiency ranking for Boiler B.",
  recommendation:
    "Reduce excess O₂ setpoint from 4.2% to 3.5% on Boiler B. Verify air damper response and burner turndown capability over the next 30 minutes. Monitor stack temperature and combustion efficiency for confirmation of improvement.",
  confidenceScore: 82,
};

export const INVESTIGATION_PACKAGES: Record<string, IInvestigationEvidence> = {
  "issue-1": BOILER_O2_INVESTIGATION,
};

export function getInvestigationByIssueId(
  issueId: string
): IInvestigationEvidence | undefined {
  return INVESTIGATION_PACKAGES[issueId];
}
