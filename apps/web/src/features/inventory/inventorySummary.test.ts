import { describe, expect, it } from "vitest";

import { summariseInventory, completionPercentage } from "./inventorySummary";

import { mockCollections } from "../../mocks/inventory";

describe("summariseInventory", () => {
  it("calculates quantities across all collections", () => {
    expect(summariseInventory(mockCollections)).toEqual({
      painted: 786,
      inProgress: 142,
      unstarted: 320,
      total: 1248,
    });
  });

  it("supports empty inventories", () => {
    expect(summariseInventory([])).toEqual({
      painted: 0,
      inProgress: 0,
      unstarted: 0,
      total: 0,
    });
  });
});

describe("completionPercentage", () => {
  it("calculates the completed percentage", () => {
    const summary = summariseInventory(mockCollections);

    expect(completionPercentage(summary)).toBe(63);
  });

  it("returns zero for an empty inventory", () => {
    expect(completionPercentage(summariseInventory([]))).toBe(0);
  });
});
