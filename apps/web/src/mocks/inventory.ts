import type { Collection } from "../features/inventory/types";

export const mockCollections: readonly Collection[] = [
  {
    id: "middle-earth",
    name: "Middle-earth",
    groups: [
      {
        id: "gondor",
        name: "Kingdom of Gondor",
        models: [
          {
            id: "warriors-of-minas-tirith",
            name: "Warriors of Minas Tirith",
            quantities: {
              painted: 272,
              inProgress: 38,
              unstarted: 68,
            },
          },
        ],
      },
      {
        id: "mordor",
        name: "Mordor",
        models: [
          {
            id: "mordor-orcs",
            name: "Mordor Orcs",
            quantities: {
              painted: 220,
              inProgress: 30,
              unstarted: 56,
            },
          },
        ],
      },
    ],
  },
  {
    id: "warhammer-40k",
    name: "Warhammer 40K",
    groups: [
      {
        id: "space-marines",
        name: "Space Marines",
        models: [
          {
            id: "intercessors",
            name: "Intercessors",
            quantities: {
              painted: 232,
              inProgress: 52,
              unstarted: 128,
            },
          },
        ],
      },
    ],
  },
  {
    id: "historical",
    name: "Historical miniatures",
    groups: [
      {
        id: "medieval",
        name: "Medieval",
        models: [
          {
            id: "infantry",
            name: "Infantry",
            quantities: {
              painted: 62,
              inProgress: 22,
              unstarted: 68,
            },
          },
        ],
      },
    ],
  },
];
