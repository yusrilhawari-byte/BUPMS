/**
 * Engineering standard references used across BUPMS calculations.
 * No formulas — metadata only.
 */

export type EngineeringStandard = {
  id: string;
  name: string;
  organization: string;
  revision: string;
  source: string;
  description: string;
};

export const ENGINEERING_STANDARDS: EngineeringStandard[] = [
  {
    id: "asme-ptc-4",
    name: "ASME PTC 4 — Fired Steam Generators",
    organization: "ASME",
    revision: "PTC 4.1",
    source: "American Society of Mechanical Engineers",
    description:
      "Performance test codes for boiler efficiency and steam generator evaluation.",
  },
  {
    id: "iso-50001",
    name: "ISO 50001 — Energy Management Systems",
    organization: "ISO",
    revision: "2018",
    source: "International Organization for Standardization",
    description:
      "Framework for establishing, implementing, and improving energy management.",
  },
  {
    id: "iso-50006",
    name: "ISO 50006 — Energy Performance Indicators",
    organization: "ISO",
    revision: "2014",
    source: "International Organization for Standardization",
    description:
      "Guidance on measuring, verifying, and reporting energy performance.",
  },
  {
    id: "asme-ptc-30",
    name: "ASME PTC 30.1 — Flue Gas Analysis",
    organization: "ASME",
    revision: "PTC 30.1",
    source: "American Society of Mechanical Engineers",
    description:
      "Guidelines for flue gas analysis and combustion performance assessment.",
  },
];

export function getEngineeringStandard(id: string): EngineeringStandard | undefined {
  return ENGINEERING_STANDARDS.find((standard) => standard.id === id);
}
