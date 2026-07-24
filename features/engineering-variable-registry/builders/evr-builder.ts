import { CATEGORY_LABELS, EVR_ROUTES } from "@/features/engineering-variable-registry/constants";
import { resolveCollectionStrategy } from "@/features/engineering-variable-registry/registry/collection-strategy-presets";
import { getVariableRegistryStore } from "@/features/engineering-variable-registry/repositories";
import type {
  DependencyMatrixEntry,
  EngineeringVariableDetailView,
  EngineeringVariableRecord,
  HierarchyNode,
  VariableCategory,
  VariableDependencyDomains,
  VariableSearchResult,
} from "@/features/engineering-variable-registry/types";
import { equipmentService } from "@/features/master-data/services/equipment-service";
import { plantService } from "@/features/master-data/services/plant-service";

function findEquipmentName(equipmentId: string): string {
  return equipmentService.findById(equipmentId)?.name ?? "—";
}

function findEquipmentTag(equipmentId: string): string {
  return equipmentService.findById(equipmentId)?.tagNumber ?? "—";
}

function findPlantName(plantId: string): string {
  return plantService.findById(plantId)?.name ?? "—";
}

function findEquipmentTypeName(typeId: string): string {
  const store = getVariableRegistryStore();
  const variable = store.variables.findAll().find((v) => v.equipmentTypeId === typeId);
  return variable?.metadata.equipmentTypeName ?? typeId;
}

export function buildVariableDetailView(
  variable: EngineeringVariableRecord
): EngineeringVariableDetailView {
  return {
    ...variable,
    collectionStrategy: resolveCollectionStrategy(variable),
    plantName: findPlantName(variable.plantId),
    equipmentName: findEquipmentName(variable.equipmentId),
    equipmentTag: findEquipmentTag(variable.equipmentId),
    equipmentTypeName: findEquipmentTypeName(variable.equipmentTypeId),
    categoryLabel: CATEGORY_LABELS[variable.category],
  };
}

export function buildEngineeringTree(): HierarchyNode[] {
  const store = getVariableRegistryStore();
  const variables = store.variables.findAll() as EngineeringVariableRecord[];
  const plants = new Map<string, HierarchyNode>();

  for (const variable of variables) {
    if (!plants.has(variable.plantId)) {
      plants.set(variable.plantId, {
        id: variable.plantId,
        type: "plant",
        label: findPlantName(variable.plantId),
        code: variable.plantId,
        children: [],
      });
    }

    const plantNode = plants.get(variable.plantId)!;
    let equipmentNode = plantNode.children.find(
      (child) => child.id === variable.equipmentId
    );
    if (!equipmentNode) {
      equipmentNode = {
        id: variable.equipmentId,
        type: "equipment",
        label: findEquipmentName(variable.equipmentId),
        code: findEquipmentTag(variable.equipmentId),
        children: [],
      };
      plantNode.children.push(equipmentNode);
    }

    let categoryNode = equipmentNode.children.find(
      (child) => child.id === `${variable.equipmentId}-${variable.category}`
    );
    if (!categoryNode) {
      categoryNode = {
        id: `${variable.equipmentId}-${variable.category}`,
        type: "category",
        label: CATEGORY_LABELS[variable.category],
        code: variable.category,
        children: [],
      };
      equipmentNode.children.push(categoryNode);
    }

    categoryNode.children.push({
      id: variable.id,
      type: "variable",
      label: variable.name,
      code: variable.code,
      children: [],
    });
  }

  return Array.from(plants.values());
}

export function buildDependencyMatrix(
  variables?: EngineeringVariableRecord[]
): DependencyMatrixEntry[] {
  const store = getVariableRegistryStore();
  const source = variables ?? (store.variables.findAll() as EngineeringVariableRecord[]);
  const entries: DependencyMatrixEntry[] = [];

  const domains = Object.keys(source[0]?.dependencies ?? {}) as (keyof VariableDependencyDomains)[];

  for (const variable of source) {
    for (const domain of domains) {
      const dependencyIds = variable.dependencies[domain] ?? [];
      if (dependencyIds.length > 0) {
        entries.push({
          variableId: variable.id,
          variableCode: variable.code,
          variableName: variable.name,
          domain,
          dependencyIds,
        });
      }
    }
  }

  return entries;
}

export function globalVariableSearch(term: string): VariableSearchResult[] {
  const normalized = term.trim().toLowerCase();
  if (!normalized) return [];

  const store = getVariableRegistryStore();
  return (store.variables.findAll() as EngineeringVariableRecord[])
    .filter(
      (variable) =>
        variable.code.toLowerCase().includes(normalized) ||
        variable.name.toLowerCase().includes(normalized) ||
        variable.description.toLowerCase().includes(normalized)
    )
    .map((variable) => ({
      id: variable.id,
      code: variable.code,
      name: variable.name,
      equipmentId: variable.equipmentId,
      category: variable.category,
      path: EVR_ROUTES.detail(variable.id),
    }));
}

export function groupVariablesByCategory(
  variables: EngineeringVariableRecord[]
): Record<VariableCategory, EngineeringVariableRecord[]> {
  const grouped = {} as Record<VariableCategory, EngineeringVariableRecord[]>;
  for (const variable of variables) {
    if (!grouped[variable.category]) grouped[variable.category] = [];
    grouped[variable.category].push(variable);
  }
  return grouped;
}
