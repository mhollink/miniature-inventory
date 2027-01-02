import type { Project } from "../features/projects/types";

export const mockProjects: readonly Project[] = [
  {
    id: "road-to-500-points",
    name: "Road to 500 points",
    description: "Prepare a painted Gondor force.",
    targetDate: "2027-02-28",
    items: [
      {
        collectionId: "middle-earth",
        groupId: "gondor",
        modelId: "warriors-of-minas-tirith",
        quantities: {
          painted: 24,
          inProgress: 6,
          unstarted: 6,
        },
      },
    ],
  },
  {
    id: "armies-of-mordor",
    name: "The armies of Mordor",
    description: "Expand the painted Mordor army.",
    targetDate: "2027-03-31",
    items: [
      {
        collectionId: "middle-earth",
        groupId: "mordor",
        modelId: "mordor-orcs",
        quantities: {
          painted: 8,
          inProgress: 10,
          unstarted: 24,
        },
      },
    ],
  },
  {
    id: "backlog-weekend",
    name: "Backlog weekend",
    description: "Work on miniatures across collections.",
    items: [
      {
        collectionId: "warhammer-40k",
        groupId: "space-marines",
        modelId: "intercessors",
        quantities: {
          painted: 0,
          inProgress: 0,
          unstarted: 10,
        },
      },
      {
        collectionId: "historical",
        groupId: "medieval",
        modelId: "infantry",
        quantities: {
          painted: 0,
          inProgress: 0,
          unstarted: 8,
        },
      },
    ],
  },
  {
    id: "medieval-skirmish-force",
    name: "Medieval skirmish force",
    description: "Complete a small historical warband.",
    items: [
      {
        collectionId: "historical",
        groupId: "medieval",
        modelId: "infantry",
        quantities: {
          painted: 12,
          inProgress: 0,
          unstarted: 0,
        },
      },
    ],
  },
];
