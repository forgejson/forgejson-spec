export * from "./types.js";

import type { ForgeJsonPipeline } from "./types.js";

export function isForgeJsonPipeline(value: unknown): value is ForgeJsonPipeline {
  if (!value || typeof value !== "object") return false;

  const candidate = value as Partial<ForgeJsonPipeline>;

  return (
    candidate.kind === "forgejson.pipeline" &&
    candidate.version === "1.0" &&
    Array.isArray(candidate.nodes) &&
    Array.isArray(candidate.edges)
  );
}
