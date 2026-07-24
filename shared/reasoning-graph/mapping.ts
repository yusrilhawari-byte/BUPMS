/**
 * Collect engineering nodes from module outputs and merge with registry.
 */

import {
  REASONING_GRAPH_REGISTRY_CHAINS,
  REASONING_GRAPH_REGISTRY_EDGES,
  REASONING_GRAPH_REGISTRY_NODES,
} from "./registry";
import {
  createCapabilityNode,
  createFindingNode,
  createKpiNode,
  createNodeFromRegistry,
  createRecommendationNode,
  createSignalNode,
  mergeNodes,
} from "./node";
import {
  createDynamicEdge,
  createEdgeFromRegistry,
  mergeEdges,
} from "./edge";
import type {
  ReasoningGraphInput,
  ReasoningGraphNode,
  ReasoningGraphEdge,
} from "./types";

function activateNodesForChains(
  nodes: ReasoningGraphNode[],
  activeChainIds: string[]
): ReasoningGraphNode[] {
  const activeNodeIds = new Set<string>();
  for (const chainId of activeChainIds) {
    const chain = REASONING_GRAPH_REGISTRY_CHAINS.find((c) => c.id === chainId);
    if (chain) chain.nodeIds.forEach((id) => activeNodeIds.add(id));
  }
  return nodes.map((n) => ({
    ...n,
    active: n.active || activeNodeIds.has(n.id),
  }));
}

function detectActiveChains(input: ReasoningGraphInput): string[] {
  const active: string[] = [];
  const rcr = input.rootCauseReasoning;
  const cdc = input.crossDisciplineCorrelation;

  const degradedCaps = new Set(
    rcr?.context.degradedCapabilities.map((c) => c.capabilityId) ?? []
  );
  const correlationRules = new Set(
    cdc?.findings.map((f) => f.ruleId) ?? []
  );

  if (
    degradedCaps.has("water-hardness") ||
    correlationRules.has("tube-scaling") ||
    correlationRules.has("heat-transfer-loss") ||
    rcr?.reasoningChains.some((c) => c.ruleId === "high-hardness" || c.ruleId === "boiler-efficiency-low")
  ) {
    active.push("chain-hardness-business-loss");
  }

  if (
    degradedCaps.has("condensate-return") ||
    degradedCaps.has("makeup-water-ratio") ||
    correlationRules.has("condensate-recovery-loss") ||
    rcr?.reasoningChains.some((c) => c.ruleId === "low-condensate-return")
  ) {
    active.push("chain-condensate-production-cost");
  }

  if (active.length === 0) {
    active.push("chain-hardness-business-loss");
  }

  return active;
}

export function collectRegistryNodes(): ReasoningGraphNode[] {
  return REASONING_GRAPH_REGISTRY_NODES.map((n) => createNodeFromRegistry(n));
}

export function collectRegistryEdges(): ReasoningGraphEdge[] {
  return REASONING_GRAPH_REGISTRY_EDGES.map((e) => createEdgeFromRegistry(e));
}

export function collectDynamicNodes(
  input: ReasoningGraphInput
): ReasoningGraphNode[] {
  const nodes: ReasoningGraphNode[] = [];
  const rcr = input.rootCauseReasoning;
  const cdc = input.crossDisciplineCorrelation;

  if (rcr) {
    for (const chain of rcr.reasoningChains) {
      nodes.push(
        createFindingNode(
          chain.ruleId,
          chain.observedProblem,
          chain.mostProbableCause,
          chain.relatedDisciplines[0],
          { confidence: chain.confidence, active: true }
        )
      );

      for (const capId of chain.relatedCapabilities) {
        const degraded = rcr.context.degradedCapabilities.find(
          (c) => c.capabilityId === capId
        );
        if (degraded) {
          nodes.push(
            createCapabilityNode(
              capId,
              degraded.title,
              degraded.disciplineId,
              { active: true, confidence: chain.confidence }
            )
          );
        }
      }

      for (const kpiId of chain.relatedKpis) {
        const kpiNode = createKpiNode(kpiId, { active: true });
        if (kpiNode) nodes.push(kpiNode);
      }
    }
  }

  if (cdc) {
    for (const finding of cdc.findings) {
      nodes.push(
        createFindingNode(
          finding.ruleId,
          finding.title,
          finding.finding,
          finding.supportingDisciplines[0],
          { confidence: finding.confidence, active: true }
        )
      );
    }
  }

  const recommendations =
    input.recommendations ?? rcr?.recommendedActions ?? [];
  for (const rec of recommendations) {
    nodes.push(
      createRecommendationNode(rec.id, rec.title, rec.description, rec.discipline, {
        active: true,
        confidence: rec.confidence,
      })
    );
  }

  const signals = input.signals ?? [];
  for (const signal of signals) {
    nodes.push(
      createSignalNode(signal.signalCode, signal.title, signal.description, {
        active: signal.severity !== "normal",
        confidence: signal.confidence,
      })
    );
  }

  return nodes;
}

export function collectDynamicEdges(
  input: ReasoningGraphInput,
  nodes: ReasoningGraphNode[]
): ReasoningGraphEdge[] {
  const edges: ReasoningGraphEdge[] = [];
  const nodeIds = new Set(nodes.map((n) => n.id));
  const rcr = input.rootCauseReasoning;

  if (rcr) {
    for (const chain of rcr.reasoningChains) {
      const findingId = `finding-${chain.ruleId}`;
      if (!nodeIds.has(findingId)) continue;

      for (const capId of chain.relatedCapabilities) {
        const capNodeId = `cap-${capId}`;
        if (nodeIds.has(capNodeId)) {
          edges.push(
            createDynamicEdge(
              `dyn-${capNodeId}-${findingId}`,
              capNodeId,
              findingId,
              "supports",
              `${capId} capability supports ${chain.observedProblem} finding.`,
              "medium",
              chain.confidence
            )
          );
        }
        const registryCap = `capability-${capId}`;
        if (nodeIds.has(registryCap)) {
          edges.push(
            createDynamicEdge(
              `dyn-reg-${registryCap}-${findingId}`,
              registryCap,
              findingId,
              "supports",
              `Registry capability ${capId} linked to active finding.`,
              "medium",
              chain.confidence
            )
          );
        }
      }

      for (const rec of rcr.recommendedActions.filter((r) =>
        chain.relatedCapabilities.some((c) => r.relatedEvidence.includes(c))
      )) {
        const recNodeId = `rec-${rec.id}`;
        if (nodeIds.has(recNodeId) && nodeIds.has(findingId)) {
          edges.push(
            createDynamicEdge(
              `dyn-${findingId}-${recNodeId}`,
              findingId,
              recNodeId,
              "produces",
              `Finding produces recommendation: ${rec.title}`,
              "strong",
              rec.confidence
            )
          );
        }
      }
    }
  }

  if (input.crossDisciplineCorrelation) {
    for (const finding of input.crossDisciplineCorrelation.findings) {
      const findingId = `finding-${finding.ruleId}`;
      for (const cap of finding.supportingCapabilities) {
        const capNodeId = `cap-${cap}`;
        const registryCap = `capability-${cap}`;
        if (nodeIds.has(capNodeId)) {
          edges.push(
            createDynamicEdge(
              `dyn-corr-${cap}-${finding.ruleId}`,
              capNodeId,
              findingId,
              "supports",
              `Correlation: ${cap} supports ${finding.title}`,
              "strong",
              finding.confidence
            )
          );
        } else if (nodeIds.has(registryCap)) {
          edges.push(
            createDynamicEdge(
              `dyn-corr-reg-${cap}-${finding.ruleId}`,
              registryCap,
              findingId,
              "supports",
              `Correlation registry link: ${cap}`,
              "strong",
              finding.confidence
            )
          );
        }
      }
    }
  }

  return edges;
}

export function buildGraphFromInput(input: ReasoningGraphInput): {
  nodes: ReasoningGraphNode[];
  edges: ReasoningGraphEdge[];
  activeChainIds: string[];
} {
  const activeChainIds = detectActiveChains(input);
  const registryNodes = collectRegistryNodes();
  const dynamicNodes = collectDynamicNodes(input);
  let nodes = mergeNodes(registryNodes, dynamicNodes);
  nodes = activateNodesForChains(nodes, activeChainIds);

  const registryEdges = collectRegistryEdges();
  const dynamicEdges = collectDynamicEdges(input, nodes);
  const edges = mergeEdges(registryEdges, dynamicEdges);

  return { nodes, edges, activeChainIds };
}

export function mapToHistorian(
  graph: import("./types").EngineeringReasoningGraph
) {
  return graph.historianMetadata;
}

export function mapToDigitalTwin(
  graph: import("./types").EngineeringReasoningGraph
) {
  return graph.digitalTwinMetadata;
}

export function mapToReports(
  graph: import("./types").EngineeringReasoningGraph
) {
  return {
    chains: graph.reasoningChains.filter((c) => c.active),
    criticalPaths: graph.criticalPaths,
    affectedKPIs: graph.affectedKPIs,
    businessImpactPath: graph.businessImpactPath,
  };
}
