import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Link,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { Link as RouterLink, useParams } from "react-router-dom";

import { GroupCard } from "../features/inventory/components/GroupCard";

import {
  summariseInventory,
  completionPercentage,
} from "../features/inventory/inventorySummary";

import { WorkflowProgress } from "../components/WorkflowProgress";
import { mockCollections } from "../mocks/inventory";

export function CollectionPage() {
  const { collectionId } = useParams();

  const collection = mockCollections.find((item) => item.id === collectionId);

  if (!collection) {
    return (
      <Stack spacing={2}>
        <Alert severity="warning">
          The requested collection could not be found.
        </Alert>

        <Box>
          <Button component={RouterLink} to="/inventory" variant="outlined">
            Return to inventory
          </Button>
        </Box>
      </Stack>
    );
  }

  const summary = summariseInventory([collection]);

  const metrics = [
    {
      label: "Painted",
      value: summary.painted,
      color: "success.main",
    },
    {
      label: "In progress",
      value: summary.inProgress,
      color: "#A47624",
    },
    {
      label: "Unstarted",
      value: summary.unstarted,
      color: "text.secondary",
    },
  ];

  return (
    <Stack spacing={3}>
      <Breadcrumbs aria-label="Breadcrumb">
        <Link component={RouterLink} to="/inventory" underline="hover">
          Inventory
        </Link>

        <Typography color="textSecondary">{collection.name}</Typography>
      </Breadcrumbs>

      <Box>
        <Typography variant="h4" component="h1">
          {collection.name}
        </Typography>

        <Typography color="textSecondary">
          {summary.total.toLocaleString()} miniatures ·{" "}
          {collection.groups.length}{" "}
          {collection.groups.length === 1 ? "group" : "groups"}
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: 3 }}>
        <Stack spacing={3}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 2,
            }}
          >
            {metrics.map((metric) => (
              <Box key={metric.label}>
                <Typography variant="body2" color="textSecondary">
                  {metric.label}
                </Typography>

                <Typography variant="h5" sx={{ color: metric.color, mt: 0.5 }}>
                  {metric.value.toLocaleString()}
                </Typography>
              </Box>
            ))}
          </Box>

          <Stack spacing={1}>
            <WorkflowProgress summary={summary} height={10} />

            <Typography variant="body2" color="textSecondary">
              {completionPercentage(summary)}% completed
            </Typography>
          </Stack>
        </Stack>
      </Paper>

      <Stack spacing={2}>
        <Typography variant="h5" component="h2">
          Groups
        </Typography>

        {collection.groups.length === 0 ? (
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography color="textSecondary">
              This collection does not contain any groups yet.
            </Typography>
          </Paper>
        ) : (
          collection.groups.map((group, index) => (
            <GroupCard
              key={`${collection.id}:${group.id}`}
              group={group}
              defaultExpanded={index === 0}
            />
          ))
        )}
      </Stack>
    </Stack>
  );
}
