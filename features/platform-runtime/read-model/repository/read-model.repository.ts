import { MemoryRepository } from "@/lib/core/repository/memory-repository";
import type { ReadModelRecord } from "@/features/platform-runtime/read-model/types/index";

let repositoryInstance: MemoryRepository<ReadModelRecord> | null = null;

export function getReadModelRepository(): MemoryRepository<ReadModelRecord> {
  if (!repositoryInstance) {
    repositoryInstance = new MemoryRepository<ReadModelRecord>();
  }

  return repositoryInstance;
}
