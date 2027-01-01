import type { Collection, InventorySummary } from "./types";

export function summariseInventory(
  collections: readonly Collection[],
): InventorySummary {
  let painted = 0;
  let inProgress = 0;
  let unstarted = 0;

  for (const collection of collections) {
    for (const group of collection.groups) {
      for (const model of group.models) {
        painted += model.quantities.painted;
        inProgress += model.quantities.inProgress;
        unstarted += model.quantities.unstarted;
      }
    }
  }

  return {
    painted,
    inProgress,
    unstarted,
    total: painted + inProgress + unstarted,
  };
}

export function completionPercentage(summary: InventorySummary): number {
  return summary.total === 0
    ? 0
    : Math.round((summary.painted / summary.total) * 100);
}
