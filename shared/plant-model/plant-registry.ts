/**
 * Plant Registry — single source of engineering topology.
 * Contains all assets, connections, and process flows for the plant.
 */

import type { PlantAsset } from "./asset";
import type { PlantConnection } from "./connection";
import type { ProcessFlow } from "./process-flow";
import { registerAssets } from "./asset-registry";

export type PlantModel = {
  id: string;
  name: string;
  site: string;
  description: string;
  assets: PlantAsset[];
  connections: PlantConnection[];
  processFlows: ProcessFlow[];
};

export const BOILER_HOUSE_PLANT: PlantModel = {
  id: "plant-boiler-house-001",
  name: "Boiler House — Utility Plant",
  site: "BUPMS Demo Site",
  description:
    "Engineering digital plant model for boiler house utility system including water treatment, feedwater, steam, and condensate return.",
  assets: [
    {
      id: "asset-softener-001",
      name: "Water Softener A",
      tag: "WS-A-001",
      assetType: "softener",
      description: "Primary ion-exchange softener for boiler make-up water.",
      manufacturer: "IonTech",
      model: "ST-200",
      capacity: "50 m³/h",
      location: "Water Treatment Area",
      status: "operational",
      parent: null,
      children: ["asset-makeup-tank-001"],
      metadata: { system: "water-treatment" },
    },
    {
      id: "asset-makeup-tank-001",
      name: "Make-Up Water Tank",
      tag: "MUT-001",
      assetType: "make-up-tank",
      description: "Storage tank for treated make-up water.",
      manufacturer: "TankWorks",
      model: "VT-500",
      capacity: "500 m³",
      location: "Water Treatment Area",
      status: "operational",
      parent: "asset-softener-001",
      children: ["asset-deaerator-pump-001"],
      metadata: { system: "water-treatment" },
    },
    {
      id: "asset-deaerator-pump-001",
      name: "Deaerator Feed Pump",
      tag: "DAP-001",
      assetType: "feedwater-pump",
      description: "Pump delivering make-up water to deaerator.",
      manufacturer: "FlowMax",
      model: "CP-80",
      capacity: "80 m³/h",
      location: "Pump House",
      status: "operational",
      parent: "asset-makeup-tank-001",
      children: ["asset-deaerator-001"],
      metadata: { system: "feedwater" },
    },
    {
      id: "asset-deaerator-001",
      name: "Deaerator",
      tag: "DA-001",
      assetType: "deaerator",
      description: "Thermal deaerator removing dissolved oxygen from feedwater.",
      manufacturer: "ThermoPlant",
      model: "DA-150",
      capacity: "120 m³/h",
      location: "Boiler House — East",
      status: "operational",
      parent: null,
      children: ["asset-feedwater-header-001", "asset-condensate-tank-001"],
      metadata: { system: "feedwater" },
    },
    {
      id: "asset-feedwater-header-001",
      name: "Feedwater Header",
      tag: "FW-HDR-001",
      assetType: "feedwater-header",
      description: "Common feedwater distribution header to boilers.",
      manufacturer: "PipeSys",
      model: "HDR-12",
      capacity: "200 m³/h",
      location: "Boiler House — Central",
      status: "operational",
      parent: "asset-deaerator-001",
      children: ["asset-boiler-b-002", "asset-economizer-b-002"],
      metadata: { system: "feedwater" },
    },
    {
      id: "asset-economizer-b-002",
      name: "Economizer — Boiler B",
      tag: "ECO-B-002",
      assetType: "economizer",
      description: "Feedwater economizer recovering flue gas heat.",
      manufacturer: "HeatRec",
      model: "ECO-45",
      capacity: "45 t/h",
      location: "Boiler B — Stack Side",
      status: "operational",
      parent: "asset-boiler-b-002",
      children: [],
      metadata: { boilerId: "BLR-B-002" },
    },
    {
      id: "asset-boiler-b-002",
      name: "Boiler B",
      tag: "BLR-B-002",
      assetType: "boiler",
      description: "Water tube bi-drum natural gas boiler.",
      manufacturer: "SteamGen",
      model: "WT-45",
      capacity: "45 t/h",
      location: "Boiler House — Bay 2",
      status: "alarm",
      parent: "asset-feedwater-header-001",
      children: [
        "asset-burner-b-002",
        "asset-economizer-b-002",
        "asset-steam-header-001",
        "asset-blowdown-tank-001",
      ],
      metadata: {
        equipmentId: "BLR-B-002",
        fuelType: "natural-gas",
        relatedCapabilities: "boiler-efficiency,specific-gas",
      },
    },
    {
      id: "asset-burner-b-002",
      name: "Burner — Boiler B",
      tag: "BRN-B-002",
      assetType: "burner",
      description: "Natural gas burner with air preheat integration.",
      manufacturer: "CombustTech",
      model: "NG-12",
      capacity: "12 MW",
      location: "Boiler B — Front",
      status: "operational",
      parent: "asset-boiler-b-002",
      children: ["asset-gas-regulator-001", "asset-air-preheater-001"],
      metadata: { boilerId: "BLR-B-002" },
    },
    {
      id: "asset-gas-regulator-001",
      name: "Gas Regulator Station",
      tag: "GRS-001",
      assetType: "gas-regulator",
      description: "Natural gas pressure regulation to burner train.",
      manufacturer: "GasFlow",
      model: "RG-400",
      capacity: "4000 Nm³/h",
      location: "Gas Yard",
      status: "operational",
      parent: null,
      children: ["asset-burner-b-002"],
      metadata: { system: "gas" },
    },
    {
      id: "asset-air-preheater-001",
      name: "Air Preheater — Boiler B",
      tag: "APH-B-002",
      assetType: "air-preheater",
      description: "Combustion air preheater using flue gas heat recovery.",
      manufacturer: "HeatRec",
      model: "APH-30",
      capacity: "30 MW",
      location: "Boiler B — Stack",
      status: "operational",
      parent: "asset-boiler-b-002",
      children: [],
      metadata: { boilerId: "BLR-B-002" },
    },
    {
      id: "asset-steam-header-001",
      name: "Main Steam Header",
      tag: "STM-HDR-001",
      assetType: "steam-header",
      description: "10 bar main steam distribution header.",
      manufacturer: "PipeSys",
      model: "HDR-10B",
      capacity: "120 t/h",
      location: "Boiler House — North",
      status: "operational",
      parent: "asset-boiler-b-002",
      children: ["asset-process-001"],
      metadata: { pressure: "10 bar" },
    },
    {
      id: "asset-process-001",
      name: "Process Steam Consumer",
      tag: "PROC-001",
      assetType: "process",
      description: "Aggregated process steam consumption point.",
      manufacturer: "N/A",
      model: "Aggregate",
      capacity: "Variable",
      location: "Production Area",
      status: "operational",
      parent: "asset-steam-header-001",
      children: ["asset-condensate-tank-001"],
      metadata: { system: "process" },
    },
    {
      id: "asset-condensate-tank-001",
      name: "Condensate Return Tank",
      tag: "CRT-001",
      assetType: "condensate-tank",
      description: "Collects returned condensate for deaerator feed.",
      manufacturer: "TankWorks",
      model: "CT-200",
      capacity: "200 m³",
      location: "Utility Area — South",
      status: "operational",
      parent: null,
      children: ["asset-deaerator-001"],
      metadata: { system: "condensate" },
    },
    {
      id: "asset-blowdown-tank-001",
      name: "Blowdown Flash Tank",
      tag: "BDT-001",
      assetType: "blowdown-tank",
      description: "Receives intermittent boiler blowdown for flash recovery.",
      manufacturer: "TankWorks",
      model: "FT-20",
      capacity: "20 m³",
      location: "Boiler House — Bay 2",
      status: "operational",
      parent: "asset-boiler-b-002",
      children: [],
      metadata: { system: "blowdown" },
    },
    {
      id: "asset-gas-meter-b-002",
      name: "Gas Flow Meter — Boiler B",
      tag: "GFM-B-002",
      assetType: "gas-meter",
      description: "Natural gas volumetric flow measurement.",
      manufacturer: "MeterPro",
      model: "GFM-100",
      capacity: "5000 Nm³/h",
      location: "Gas Line — Boiler B",
      status: "operational",
      parent: "asset-gas-regulator-001",
      children: [],
      metadata: { boilerId: "BLR-B-002" },
    },
    {
      id: "asset-steam-flow-b-002",
      name: "Steam Flow Meter — Boiler B",
      tag: "SFM-B-002",
      assetType: "flow-meter",
      description: "Main steam flow measurement at boiler outlet.",
      manufacturer: "MeterPro",
      model: "SFM-50",
      capacity: "50 t/h",
      location: "Boiler B — Steam Outlet",
      status: "operational",
      parent: "asset-boiler-b-002",
      children: [],
      metadata: { boilerId: "BLR-B-002" },
    },
  ],
  connections: [
    {
      id: "conn-001",
      source: "asset-softener-001",
      target: "asset-makeup-tank-001",
      connectionType: "water",
      medium: "Treated Water",
      direction: "forward",
      description: "Softened make-up water to storage tank.",
    },
    {
      id: "conn-002",
      source: "asset-makeup-tank-001",
      target: "asset-deaerator-pump-001",
      connectionType: "water",
      medium: "Make-Up Water",
      direction: "forward",
      description: "Make-up water to deaerator feed pump.",
    },
    {
      id: "conn-003",
      source: "asset-deaerator-pump-001",
      target: "asset-deaerator-001",
      connectionType: "water",
      medium: "Feedwater",
      direction: "forward",
      description: "Pump discharge to deaerator.",
    },
    {
      id: "conn-004",
      source: "asset-deaerator-001",
      target: "asset-feedwater-header-001",
      connectionType: "water",
      medium: "Deaerated Feedwater",
      direction: "forward",
      description: "Deaerator outlet to feedwater header.",
    },
    {
      id: "conn-005",
      source: "asset-feedwater-header-001",
      target: "asset-economizer-b-002",
      connectionType: "water",
      medium: "Feedwater",
      direction: "forward",
      description: "Feedwater to economizer inlet.",
    },
    {
      id: "conn-006",
      source: "asset-economizer-b-002",
      target: "asset-boiler-b-002",
      connectionType: "water",
      medium: "Heated Feedwater",
      direction: "forward",
      description: "Economizer outlet to boiler drum.",
    },
    {
      id: "conn-007",
      source: "asset-gas-regulator-001",
      target: "asset-burner-b-002",
      connectionType: "gas",
      medium: "Natural Gas",
      direction: "forward",
      description: "Regulated gas supply to burner.",
    },
    {
      id: "conn-008",
      source: "asset-burner-b-002",
      target: "asset-boiler-b-002",
      connectionType: "gas",
      medium: "Combustion",
      direction: "forward",
      description: "Burner combustion chamber integration.",
    },
    {
      id: "conn-009",
      source: "asset-boiler-b-002",
      target: "asset-steam-header-001",
      connectionType: "steam",
      medium: "Saturated Steam",
      direction: "forward",
      description: "Boiler steam outlet to main header.",
    },
    {
      id: "conn-010",
      source: "asset-steam-header-001",
      target: "asset-process-001",
      connectionType: "steam",
      medium: "Process Steam",
      direction: "forward",
      description: "Steam distribution to process consumers.",
    },
    {
      id: "conn-011",
      source: "asset-process-001",
      target: "asset-condensate-tank-001",
      connectionType: "condensate",
      medium: "Condensate Return",
      direction: "forward",
      description: "Process condensate return collection.",
    },
    {
      id: "conn-012",
      source: "asset-condensate-tank-001",
      target: "asset-deaerator-001",
      connectionType: "condensate",
      medium: "Returned Condensate",
      direction: "forward",
      description: "Condensate return to deaerator.",
    },
    {
      id: "conn-013",
      source: "asset-boiler-b-002",
      target: "asset-blowdown-tank-001",
      connectionType: "water",
      medium: "Blowdown",
      direction: "forward",
      description: "Intermittent boiler blowdown discharge.",
    },
    {
      id: "conn-014",
      source: "asset-gas-meter-b-002",
      target: "asset-burner-b-002",
      connectionType: "signal",
      medium: "Flow Measurement",
      direction: "forward",
      description: "Gas flow instrumentation signal to control system.",
    },
    {
      id: "conn-015",
      source: "asset-steam-flow-b-002",
      target: "asset-boiler-b-002",
      connectionType: "signal",
      medium: "Flow Measurement",
      direction: "forward",
      description: "Steam flow instrumentation signal.",
    },
  ],
  processFlows: [
    {
      id: "flow-feedwater-steam-condensate",
      name: "Feedwater — Steam — Condensate Cycle",
      system: "boiler-house",
      description:
        "Primary utility cycle from water treatment through boiler to process and condensate return.",
      steps: [
        { id: "step-01", sequence: 1, assetId: "asset-softener-001", label: "Softener", medium: "water", description: "Water softening" },
        { id: "step-02", sequence: 2, assetId: "asset-makeup-tank-001", label: "Make-Up Tank", medium: "water", description: "Make-up storage" },
        { id: "step-03", sequence: 3, assetId: "asset-deaerator-pump-001", label: "Deaerator Pump", medium: "water", description: "Feed pump" },
        { id: "step-04", sequence: 4, assetId: "asset-deaerator-001", label: "Deaerator", medium: "water", description: "Oxygen removal" },
        { id: "step-05", sequence: 5, assetId: "asset-feedwater-header-001", label: "Feedwater Header", medium: "water", description: "Distribution" },
        { id: "step-06", sequence: 6, assetId: "asset-boiler-b-002", label: "Boiler B", medium: "steam", description: "Steam generation" },
        { id: "step-07", sequence: 7, assetId: "asset-steam-header-001", label: "Steam Header", medium: "steam", description: "Steam distribution" },
        { id: "step-08", sequence: 8, assetId: "asset-process-001", label: "Process", medium: "steam", description: "Steam consumption" },
        { id: "step-09", sequence: 9, assetId: "asset-condensate-tank-001", label: "Condensate Tank", medium: "condensate", description: "Condensate collection" },
        { id: "step-10", sequence: 10, assetId: "asset-deaerator-001", label: "Deaerator Return", medium: "condensate", description: "Condensate return loop" },
      ],
    },
    {
      id: "flow-gas-combustion",
      name: "Gas Supply — Combustion",
      system: "combustion",
      description: "Natural gas supply path from regulator to burner.",
      steps: [
        { id: "step-g01", sequence: 1, assetId: "asset-gas-regulator-001", label: "Gas Regulator", medium: "gas", description: "Pressure regulation" },
        { id: "step-g02", sequence: 2, assetId: "asset-gas-meter-b-002", label: "Gas Meter", medium: "gas", description: "Flow measurement" },
        { id: "step-g03", sequence: 3, assetId: "asset-burner-b-002", label: "Burner", medium: "gas", description: "Combustion" },
        { id: "step-g04", sequence: 4, assetId: "asset-boiler-b-002", label: "Boiler B", medium: "gas", description: "Heat transfer" },
      ],
    },
  ],
};

let activePlant: PlantModel = BOILER_HOUSE_PLANT;
let initialized = false;

export function initializePlantRegistry(
  plant: PlantModel = BOILER_HOUSE_PLANT
): void {
  activePlant = plant;
  registerAssets(plant.assets);
  initialized = true;
}

export function getActivePlant(): PlantModel {
  if (!initialized) {
    initializePlantRegistry();
  }
  return activePlant;
}

export function getPlantAssets(): PlantAsset[] {
  return getActivePlant().assets;
}

export function getPlantConnections(): PlantConnection[] {
  return getActivePlant().connections;
}

export function getPlantProcessFlows(): ProcessFlow[] {
  return getActivePlant().processFlows;
}

export function registerPlant(plant: PlantModel): void {
  activePlant = plant;
  registerAssets(plant.assets);
}

export function getEquipmentIdForAsset(assetId: string): string | undefined {
  const asset = getActivePlant().assets.find((a) => a.id === assetId);
  const equipmentId = asset?.metadata.equipmentId;
  return equipmentId !== undefined ? String(equipmentId) : undefined;
}

export function findAssetByEquipmentId(
  equipmentId: string
): PlantAsset | undefined {
  return getActivePlant().assets.find(
    (a) => String(a.metadata.equipmentId) === equipmentId
  );
}
