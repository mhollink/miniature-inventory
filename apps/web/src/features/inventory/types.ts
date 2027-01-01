export interface WorkflowQuantities {
  painted: number;
  inProgress: number;
  unstarted: number;
}

export interface Model {
  id: string;
  name: string;
  quantities: WorkflowQuantities;
}

export interface Group {
  id: string;
  name: string;
  models: readonly Model[];
}

export interface Collection {
  id: string;
  name: string;
  groups: readonly Group[];
}

export interface InventorySummary extends WorkflowQuantities {
  total: number;
}
