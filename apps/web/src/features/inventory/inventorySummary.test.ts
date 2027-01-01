import { describe, expect, it } from "vitest";

import {
  summariseInventory,
  completionPercentage,
  summariseGroup,
  summariseModels,
} from "./inventorySummary";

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

describe("summariseGroup", () => {
  it("calculates quantities for a single group", () => {
    const group = mockCollections[0].groups[0];

    expect(summariseGroup(group)).toEqual({
      painted: 272,
      inProgress: 38,
      unstarted: 68,
      total: 378,
    });
  });
});

describe("summariseModels", () => {
  it("supports groups without models", () => {
    expect(summariseModels([])).toEqual({
      painted: 0,
      inProgress: 0,
      unstarted: 0,
      total: 0,
    });
  });
});
