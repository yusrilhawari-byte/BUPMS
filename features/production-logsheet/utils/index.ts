export * from "./shift-mapper";
export * from "./permissions";
export * from "./validation";
export * from "./route-resolver";
export * from "./checkpoint-progress";

export function nowIso(): string {
  return new Date().toISOString();
}
