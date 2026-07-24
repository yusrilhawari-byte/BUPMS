import type {
  PerformanceAnalyzer,
  PerformanceInput,
  PerformanceSnapshot,
} from "@/features/engineering-performance/types/performance.types";
import { performanceAnalyzer } from "@/features/engineering-performance/analyzers/performance.analyzer";
import { healthEngine } from "@/features/engineering-performance/engines/health/health.engine";
import { diagnosisEngine } from "@/features/engineering-performance/engines/diagnosis/diagnosis.engine";
import { trendEngine } from "@/features/engineering-performance/engines/trend/trend.engine";
import { opportunityEngine } from "@/features/engineering-performance/engines/opportunity/opportunity.engine";

type RegisteredEngine = {
  name: string;
  type: "analyzer" | "health" | "diagnosis" | "trend" | "opportunity";
};

/**
 * Central registry for all performance engines and analyzers.
 */
export class PerformanceRegistry {
  private readonly analyzers = new Map<string, PerformanceAnalyzer>();

  private readonly engines: RegisteredEngine[] = [];

  constructor() {
    this.registerDefaults();
  }

  registerAnalyzer(analyzer: PerformanceAnalyzer): void {
    this.analyzers.set(analyzer.name, analyzer);
  }

  registerEngine(name: string, type: RegisteredEngine["type"]): void {
    this.engines.push({ name, type });
  }

  getAnalyzer(name: string): PerformanceAnalyzer | null {
    return this.analyzers.get(name) ?? null;
  }

  listAnalyzers(): PerformanceAnalyzer[] {
    return Array.from(this.analyzers.values());
  }

  listEngines(): RegisteredEngine[] {
    return [...this.engines];
  }

  count(): number {
    return this.analyzers.size + this.engines.length;
  }

  private registerDefaults(): void {
    this.registerAnalyzer({
      name: performanceAnalyzer.name,
      analyze: (input) => {
        const partial = performanceAnalyzer.analyze(input);
        return partial;
      },
    });

    this.registerEngine(healthEngine.name, "health");
    this.registerEngine(diagnosisEngine.name, "diagnosis");
    this.registerEngine(trendEngine.name, "trend");
    this.registerEngine(opportunityEngine.name, "opportunity");
    this.registerEngine("kpi-engine", "analyzer");
  }
}

export const performanceRegistry = new PerformanceRegistry();
