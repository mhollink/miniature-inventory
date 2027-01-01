import { Box, Button, Paper, Stack, Typography } from "@mui/material";

import { Link } from "react-router-dom";

import FolderOutlined from "@mui/icons-material/FolderOutlined";
import ChevronRightOutlined from "@mui/icons-material/ChevronRightOutlined";

import { WorkflowProgress } from "../components/WorkflowProgress";

import {
  summariseInventory,
  completionPercentage,
} from "../features/inventory/inventorySummary";

import { mockCollections } from "../mocks/inventory";
import { colors } from "../theme/theme";

export function OverviewPage() {
  const summary = summariseInventory(mockCollections);

  const metrics = [
    {
      label: "Total miniatures",
      value: summary.total,
      color: colors.primary,
    },
    {
      label: "Painted",
      value: summary.painted,
      color: colors.painted,
    },
    {
      label: "In progress",
      value: summary.inProgress,
      color: "#A47624",
    },
    {
      label: "Unstarted",
      value: summary.unstarted,
      color: "#687570",
    },
  ];

  return (
    <Stack spacing={4}>
      {/* Page heading */}
      <Stack
        direction={{ xs: "column", sm: "row" }}

        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
        }}
      >
        <Box>
          <Typography variant="h4" component="h1">
            Hobby overview
          </Typography>

          <Typography color="textSecondary">
            Your collection and painting progress
          </Typography>
        </Box>

        <Button component={Link} to="/inventory" variant="contained">
          View inventory
        </Button>
      </Stack>

      {/* Inventory statistics */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {metrics.map((metric) => (
          <Paper key={metric.label} variant="outlined" sx={{ p: 2.5 }}>
            <Typography variant="body2" color="textSecondary">
              {metric.label}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                mt: 1,
                color: metric.color,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {metric.value.toLocaleString()}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* Overall progress */}
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h6">Painting progress</Typography>

            <Typography fontWeight={600} color="success">
              {completionPercentage(summary)}%
            </Typography>
          </Stack>

          <WorkflowProgress summary={summary} height={12} />

          <Typography variant="body2" color="textSecondary">
            {summary.painted.toLocaleString()} of{" "}
            {summary.total.toLocaleString()} miniatures painted
          </Typography>
        </Stack>
      </Paper>

      {/* Collection overview */}
      <Stack spacing={2}>
        <Typography variant="h5" component="h2">
          Your collections
        </Typography>

        {mockCollections.map((collection) => {
          const collectionSummary = summariseInventory([collection]);

          return (
            <Paper
              key={collection.id}
              component={Link}
              to={`/inventory/${collection.id}`}
              variant="outlined"
              sx={{
                display: "block",
                p: 2.5,
                color: "text.primary",
                textDecoration: "none",
                transition: "border-color 150ms",
                "&:hover": {
                  borderColor: "primary.main",
                },
                "&:focus-visible": {
                  outline: `2px solid ${colors.primary}`,
                  outlineOffset: 2,
                },
              }}
            >
              <Stack spacing={2}>
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "center" }}
                >
                  <Box
                    sx={{
                      p: 1.25,
                      display: "flex",
                      bgcolor: "#28756B14",
                      borderRadius: 2,
                      color: "primary.main",
                    }}
                  >
                    <FolderOutlined />
                  </Box>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography fontWeight={600}>{collection.name}</Typography>

                    <Typography variant="body2" color="textSecondary">
                      {collectionSummary.total} miniatures ·{" "}
                      {collection.groups.length} groups
                    </Typography>
                  </Box>

                  <Typography color="success" fontWeight={600}>
                    {completionPercentage(collectionSummary)}%
                  </Typography>

                  <ChevronRightOutlined color="action" />
                </Stack>

                <WorkflowProgress summary={collectionSummary} />
              </Stack>
            </Paper>
          );
        })}
      </Stack>
    </Stack>
  );
}
