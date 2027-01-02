import type { Collection } from "../inventory/types";

import {
  summariseQuantities,
  completionPercentage,
} from "../inventory/inventorySummary";

import type {
  Project,
  ProjectItem,
  ProjectStatus,
  ProjectSummary,
} from "./types";

export const projectStatusLabels: Record<ProjectStatus, string> = {
  planned: "Planned",
  active: "Active",
  completed: "Completed",
};

export function summariseProject(project: Project): ProjectSummary {
  const summary = summariseQuantities(
    project.items.map((item) => item.quantities),
  );

  let status: ProjectStatus = "planned";

  if (summary.total > 0) {
    if (summary.painted === summary.total) {
      status = "completed";
    } else if (summary.painted > 0 || summary.inProgress > 0) {
      status = "active";
    }
  }

  return {
    ...summary,
    completion: completionPercentage(summary),
    status,
  };
}

export function findProjectItemSource(
  collections: readonly Collection[],
  item: ProjectItem,
) {
  const collection = collections.find(
    (collection) => collection.id === item.collectionId,
  );

  const group = collection?.groups.find((group) => group.id === item.groupId);

  const model = group?.models.find((model) => model.id === item.modelId);

  if (!collection || !group || !model) {
    return undefined;
  }

  return { collection, group, model };
}

export function formatTargetDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
