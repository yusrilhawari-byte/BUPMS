import type {
  DependencyEdge,
  DependencyGraph,
  DependencyNode,
  DependencyRelation,
  EngineeringAutomation,
} from "@/features/engineering-automation/types/automation.types";

/** Topological sort for execution order. */
function topologicalSort(nodes: DependencyNode[]): DependencyNode[] {
  const sorted: DependencyNode[] = [];
  const visited = new Set<string>();
  const visiting = new Set<string>();
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  function visit(nodeId: string): void {
    if (visited.has(nodeId)) return;
    if (visiting.has(nodeId)) return;

    visiting.add(nodeId);
    const node = nodeMap.get(nodeId);
    if (node) {
      for (const dep of node.dependencies) {
        visit(dep);
      }
    }
    visiting.delete(nodeId);
    visited.add(nodeId);
    if (node) sorted.push(node);
  }

  for (const node of nodes) {
    visit(node.id);
  }

  return sorted.map((node, index) => ({ ...node, executionOrder: index + 1 }));
}

/** Builds dependency graph from automations. */
export function buildDependencyGraph(
  automations: EngineeringAutomation[]
): DependencyGraph {
  const woCodeToAutomationId = new Map<string, string>();
  for (const automation of automations) {
    if (!woCodeToAutomationId.has(automation.workOrderCode)) {
      woCodeToAutomationId.set(automation.workOrderCode, automation.id);
    }
  }

  const edges: DependencyEdge[] = [];
  const nodes: DependencyNode[] = automations.map((automation) => {
    const dependencies: string[] = [];

    for (const depWorkOrderCode of automation.dependencyCodes) {
      const depAutomationId = woCodeToAutomationId.get(depWorkOrderCode);
      if (depAutomationId && depAutomationId !== automation.id) {
        dependencies.push(depAutomationId);
        edges.push({
          from: depAutomationId,
          to: automation.id,
          relation: "REQUIRES",
        });
      }
    }

    return {
      id: automation.id,
      automationCode: automation.code,
      workOrderCode: automation.workOrderCode,
      dependencies,
      dependents: [],
      executionOrder: 0,
    };
  });

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  for (const edge of edges) {
    const fromNode = nodeMap.get(edge.from);
    if (fromNode) {
      fromNode.dependents.push(edge.to);
    }
  }

  const sortedNodes = topologicalSort(nodes);

  return { nodes: sortedNodes, edges };
}

/** Resolves execution order from dependency graph. */
export function resolveExecutionOrder(graph: DependencyGraph): string[] {
  return [...graph.nodes]
    .sort((a, b) => a.executionOrder - b.executionOrder)
    .map((n) => n.automationCode);
}

/** Finds parallel execution groups (no mutual dependencies). */
export function findParallelGroups(graph: DependencyGraph): string[][] {
  const groups: string[][] = [];

  const orders = [...new Set(graph.nodes.map((n) => n.executionOrder))].sort(
    (a, b) => a - b
  );

  for (const order of orders) {
    const nodesAtOrder = graph.nodes.filter((n) => n.executionOrder === order);
    if (nodesAtOrder.length > 1) {
      groups.push(nodesAtOrder.map((n) => n.automationCode));
    }
  }

  return groups;
}

export const dependencyEngine = {
  buildGraph: buildDependencyGraph,
  resolveOrder: resolveExecutionOrder,
  findParallelGroups,
};
