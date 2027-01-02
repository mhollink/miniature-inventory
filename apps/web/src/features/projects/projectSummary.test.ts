import { describe, expect, it } from "vitest";

import { summariseProject } from "./projectSummary";
import { mockProjects } from "../../mocks/projects";

describe("summariseProject", () => {
  it("calculates progress for an active project", () => {
    expect(summariseProject(mockProjects[0])).toEqual({
      painted: 24,
      inProgress: 6,
      unstarted: 6,
      total: 36,
      completion: 67,
      status: "active",
    });
  });

  it("combines items from multiple collections", () => {
    expect(summariseProject(mockProjects[2])).toEqual({
      painted: 0,
      inProgress: 0,
      unstarted: 18,
      total: 18,
      completion: 0,
      status: "planned",
    });
  });

  it("recognises completed projects", () => {
    const summary = summariseProject(mockProjects[3]);

    expect(summary.completion).toBe(100);
    expect(summary.status).toBe("completed");
  });

  it("does not mark an empty project as completed", () => {
    const summary = summariseProject({
      ...mockProjects[0],
      items: [],
    });

    expect(summary.completion).toBe(0);
    expect(summary.status).toBe("planned");
  });
});
