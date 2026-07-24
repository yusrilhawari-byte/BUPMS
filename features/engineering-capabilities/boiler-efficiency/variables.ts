/**
 * Engineering input variables for Boiler Efficiency capability.
 * Contains ONLY variable definitions — no calculation logic.
 */

export type EngineeringVariable = {
  name: string;
  value: number;
  unit: string;
  description: string;
};

export type BoilerEfficiencyVariables = {
  steamFlow: EngineeringVariable;
  fuelFlow: EngineeringVariable;
  steamPressure: EngineeringVariable;
  steamTemperature: EngineeringVariable;
  feedwaterTemperature: EngineeringVariable;
  fuelHhv: EngineeringVariable;
  steamEnthalpy: EngineeringVariable;
  feedwaterEnthalpy: EngineeringVariable;
};

/**
 * Simulation dataset — Boiler B, Day Shift A.
 * Values aligned with Mission Control and investigation narrative.
 */
export const BOILER_EFFICIENCY_SIMULATION_INPUT: BoilerEfficiencyVariables = {
  steamFlow: {
    name: "Steam Flow",
    value: 42.8,
    unit: "t/h",
    description: "Main steam mass flow rate at economizer outlet.",
  },
  fuelFlow: {
    name: "Fuel Flow",
    value: 2.68,
    unit: "t/h",
    description: "Natural gas fuel mass flow to burner.",
  },
  steamPressure: {
    name: "Steam Pressure",
    value: 10.0,
    unit: "bar",
    description: "Main steam header pressure.",
  },
  steamTemperature: {
    name: "Steam Temperature",
    value: 184,
    unit: "°C",
    description: "Saturated steam temperature at operating pressure.",
  },
  feedwaterTemperature: {
    name: "Feedwater Temperature",
    value: 104,
    unit: "°C",
    description: "Economizer outlet feedwater temperature.",
  },
  fuelHhv: {
    name: "Fuel HHV",
    value: 42892,
    unit: "kJ/kg",
    description: "Higher heating value of natural gas fuel.",
  },
  steamEnthalpy: {
    name: "Steam Enthalpy",
    value: 2778,
    unit: "kJ/kg",
    description: "Specific enthalpy of steam at operating pressure.",
  },
  feedwaterEnthalpy: {
    name: "Feedwater Enthalpy",
    value: 436,
    unit: "kJ/kg",
    description: "Specific enthalpy of feedwater at economizer outlet.",
  },
};
