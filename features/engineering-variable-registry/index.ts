// Components
export { VariableBadge } from "./components/variable-badge";
export { VariableTable } from "./components/variable-table";
export { VariableDetail } from "./components/variable-detail";
export { DependencyMatrix } from "./components/dependency-matrix";
export { EngineeringTree } from "./components/engineering-tree";
export { EquipmentVariableExplorer } from "./components/equipment-variable-explorer";
export { ParameterLibrary } from "./components/parameter-library";

// Pages
export { EvrHubPage } from "./pages/evr-hub-page";
export { VariableDetailPage } from "./pages/variable-detail-page";
export { ParameterLibraryPage } from "./pages/parameter-library-page";

// Services — Public API
export {
  engineeringVariableService,
  engineeringVariableCollectionService,
} from "./services";

// Registry
export {
  BOILER_LIBRARY_META,
  BOILER_LIBRARY_ID,
  buildBoilerVariableLibrary,
  BOILER_COLLECTION_OVERRIDES,
  resolveCollectionStrategy,
  withCollectionStrategy,
} from "./registry";

// Hooks
export { useVariableSearch, useGlobalVariableSearch, useEngineeringTree } from "./hooks";

// Builders
export {
  buildVariableDetailView,
  buildEngineeringTree,
  buildDependencyMatrix,
  globalVariableSearch,
  groupVariablesByCategory,
} from "./builders";

// Constants & Types
export * from "./constants";
export * from "./types";

// Validators
export { validateEngineeringVariable } from "./validators";
