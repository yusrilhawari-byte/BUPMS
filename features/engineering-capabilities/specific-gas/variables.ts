/**
 * Engineering input variables for Specific Gas Consumption capability.
 * Contains ONLY variable definitions — no calculation logic.
 */

export type EngineeringVariable = {
  name: string;
  value: number;
  unit: string;
  description: string;
};

export type SpecificGasVariables = {
  steamProduction: EngineeringVariable;
  gasConsumption: EngineeringVariable;
  boilerLoad: EngineeringVariable;
  feedwaterTemperature: EngineeringVariable;
  stackTemperature: EngineeringVariable;
  excessAir: EngineeringVariable;
  operatingHours: EngineeringVariable;
  fuelHhv: EngineeringVariable;
  gasDensity: EngineeringVariable;
};

/**
 * Simulation dataset — Boiler B, Day Shift A.
 * Aligned with Boiler Efficiency capability and Mission Control narrative.
 */
export const SPECIFIC_GAS_SIMULATION_INPUT: SpecificGasVariables = {
  steamProduction: {
    name: "Steam Production",
    value: 42.8,
    unit: "t/h",
    description: "Main steam mass flow rate at economizer outlet.",
  },
  gasConsumption: {
    name: "Gas Consumption",
    value: 3733,
    unit: "Nm³/h",
    description: "Natural gas volumetric flow at standard conditions.",
  },
  boilerLoad: {
    name: "Boiler Load",
    value: 95.1,
    unit: "%",
    description: "Current steam output as percentage of design capacity.",
  },
  feedwaterTemperature: {
    name: "Feedwater Temperature",
    value: 104,
    unit: "°C",
    description: "Economizer outlet feedwater temperature.",
  },
  stackTemperature: {
    name: "Stack Temperature",
    value: 218,
    unit: "°C",
    description: "Flue gas temperature at stack outlet.",
  },
  excessAir: {
    name: "Excess Air",
    value: 4.2,
    unit: "% O₂",
    description: "Excess oxygen in flue gas indicating combustion air level.",
  },
  operatingHours: {
    name: "Operating Hours",
    value: 8,
    unit: "h",
    description: "Elapsed operating hours for current shift period.",
  },
  fuelHhv: {
    name: "Fuel HHV",
    value: 42892,
    unit: "kJ/kg",
    description: "Higher heating value of natural gas fuel.",
  },
  gasDensity: {
    name: "Gas Density",
    value: 0.718,
    unit: "kg/Nm³",
    description: "Natural gas density at standard conditions for mass-volume conversion.",
  },
};
