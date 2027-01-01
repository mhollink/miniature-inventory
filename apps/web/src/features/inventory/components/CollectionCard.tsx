import { Box, Paper, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";

import FolderOutlined from "@mui/icons-material/FolderOutlined";
import ChevronRightOutlined from "@mui/icons-material/ChevronRightOutlined";

import type { Collection } from "../types";

import { summariseInventory, completionPercentage } from "../inventorySummary";

import { WorkflowProgress } from "../../../components/WorkflowProgress";

interface Props {
  collection: Collection;
}

export function CollectionCard({ collection }: Props) {
  const summary = summariseInventory([collection]);

  return (
    <Paper
      component={Link}
      to={`/inventory/${collection.id}`}
      variant="outlined"
      sx={{
        display: "block",
        height: "100%",
        p: 2.5,
        textDecoration: "none",
        color: "text.primary",
        transition: "border-color 150ms",
        "&:hover": {
          borderColor: "primary.main",
        },
        "&:focus-visible": {
          outline: "2px solid",
          outlineColor: "primary.main",
          outlineOffset: 2,
        },
      }}
    >
      <Stack spacing={3}>
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              display: "flex",
              p: 1.25,
              borderRadius: 2,
              bgcolor: "#28756B14",
              color: "primary.main",
            }}
          >
            <FolderOutlined />
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography fontWeight={600}>{collection.name}</Typography>

            <Typography variant="body2" color="textSecondary">
              {collection.groups.length}{" "}
              {collection.groups.length === 1 ? "group" : "groups"}
            </Typography>
          </Box>

          <ChevronRightOutlined color="action" />
        </Stack>

        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="h4">
              {summary.total.toLocaleString()}
            </Typography>

            <Typography variant="caption" color="textSecondary">
              Miniatures
            </Typography>
          </Box>

          <Typography variant="h5" color="success">
            {completionPercentage(summary)}%
          </Typography>
        </Stack>

        <Stack spacing={1}>
          <WorkflowProgress summary={summary} />

          <Typography variant="caption" color="textSecondary">
            {summary.painted} painted · {summary.inProgress} in progress
          </Typography>
        </Stack>
      </Stack>
    </Paper>
  );
}
