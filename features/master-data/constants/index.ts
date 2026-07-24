export const MASTER_DATA_STORAGE_KEY = "bupms-master-data-store-v2";

export const MASTER_DATA_ROUTES = {
  hub: "/master-data",
  company: "/master-data/company",
  plants: "/master-data/plants",
  areas: "/master-data/areas",
  utilities: "/master-data/utilities",
  equipment: "/master-data/equipment",
  equipmentNew: "/master-data/equipment/new",
  equipmentDetail: (id: string) => `/master-data/equipment/${id}`,
  equipmentEdit: (id: string) => `/master-data/equipment/${id}/edit`,
} as const;

export const MASTER_DATA_PERMISSIONS = {
  read: "master-data.read",
  create: "master-data.create",
  update: "master-data.update",
  archive: "master-data.archive",
  restore: "master-data.restore",
} as const;

export const DEFAULT_PAGE_SIZE = 20;

export const SUPPORTED_EQUIPMENT_TYPES = [
  "Boiler",
  "Economizer",
  "Burner",
  "Feedwater Pump",
  "Condensate Pump",
  "Softener",
  "Deaerator",
  "Flash Tank",
  "Steam Header",
  "Gas Regulator",
  "FD Fan",
  "ID Fan",
  "Blower",
  "Control Valve",
  "Safety Valve",
  "Pressure Gauge",
  "Temperature Sensor",
  "Flow Meter",
  "Water Meter",
  "Gas Meter",
] as const;

export const UTILITY_TYPE_LABELS: Record<string, string> = {
  "boiler-house": "Boiler House",
  "steam-header": "Steam Header",
  "water-treatment": "Water Treatment",
  "fuel-system": "Fuel System",
  electrical: "Electrical",
  "instrument-air": "Instrument Air",
};

export const EQUIPMENT_STATUS_LABELS: Record<string, string> = {
  operational: "Operational",
  standby: "Standby",
  maintenance: "Maintenance",
  "out-of-service": "Out of Service",
  decommissioned: "Decommissioned",
};

export const CAPACITY_UNITS = ["MW", "kW", "TPH", "m³/h", "kPa", "°C", "m³", "kg/h"] as const;
