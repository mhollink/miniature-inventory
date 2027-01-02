import type { WorkflowQuantities, InventorySummary } from "../inventory/types";

export type ProjectStatus = "planned" | "active" | "completed";

export interface ProjectItem {
  collectionId: string;
  groupId: string;
  modelId: string;
  quantities: WorkflowQuantities;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  targetDate?: string;
  items: readonly ProjectItem[];
}

export interface ProjectSummary extends InventorySummary {
  completion: number;
  status: ProjectStatus;
}
