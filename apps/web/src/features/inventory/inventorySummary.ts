import type { Collection, Group, Model, InventorySummary } from "./types";

export function summariseModels(models: readonly Model[]): InventorySummary {
  let painted = 0;
  let inProgress = 0;
  let unstarted = 0;

  for (const model of models) {
    painted += model.quantities.painted;
    inProgress += model.quantities.inProgress;
    unstarted += model.quantities.unstarted;
  }

  return {
    painted,
    inProgress,
    unstarted,
    total: painted + inProgress + unstarted,
  };
}

export function summariseGroup(group: Group): InventorySummary {
  return summariseModels(group.models);
}

export function summariseInventory(
  collections: readonly Collection[],
): InventorySummary {
  return summariseModels(
    collections.flatMap((collection) =>
      collection.groups.flatMap((group) => group.models),
    ),
  );
}

export function completionPercentage(summary: InventorySummary): number {
  return summary.total === 0
    ? 0
    : Math.round((summary.painted / summary.total) * 100);
}
