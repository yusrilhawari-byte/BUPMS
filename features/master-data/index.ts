// Components
export { StatusBadge } from "./components/status-badge";
export { CapacityBadge } from "./components/capacity-badge";
export { MasterBreadcrumb } from "./components/master-breadcrumb";
export { PlantSelector } from "./components/plant-selector";
export { HierarchyExplorer } from "./components/hierarchy-explorer";
export { PlantTree } from "./components/plant-tree";
export { EquipmentTable } from "./components/equipment-table";
export { EquipmentCard } from "./components/equipment-card";
export { EquipmentDetail } from "./components/equipment-detail";
export { EquipmentForm } from "./components/equipment-form";

// Pages
export { MasterDataHubPage } from "./pages/master-data-hub-page";
export { CompanyPage } from "./pages/company-page";
export { PlantsPage } from "./pages/plants-page";
export { AreasPage } from "./pages/areas-page";
export { UtilitiesPage } from "./pages/utilities-page";
export { EquipmentListPage } from "./pages/equipment-list-page";
export { EquipmentNewPage } from "./pages/equipment-new-page";
export { EquipmentDetailPage } from "./pages/equipment-detail-page";
export { EquipmentEditPage } from "./pages/equipment-edit-page";
export { MasterRecordForm } from "./components/master-record-form";

// Services — Public API
export {
  companyService,
  plantService,
  areaService,
  utilityService,
  equipmentService,
  equipmentTypeService,
} from "./services";

// Hooks
export {
  useEquipmentSearch,
  useGlobalMasterSearch,
  useMasterDataReference,
} from "./hooks";

// Constants & Types
export * from "./constants";
export * from "./types";

// Validators
export {
  validatePlant,
  validateArea,
  validateUtility,
  validateEquipment,
} from "./validators";

// Builders
export {
  buildHierarchyTree,
  buildEquipmentDetailView,
  globalSearch,
  buildBreadcrumb,
  formatUtilityType,
} from "./builders/master-data-builder";
