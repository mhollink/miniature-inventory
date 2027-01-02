import { Box, Chip, Paper, Stack, Typography } from "@mui/material";

import { Link } from "react-router-dom";

import AssignmentOutlined from "@mui/icons-material/AssignmentOutlined";
import CalendarTodayOutlined from "@mui/icons-material/CalendarTodayOutlined";

import type { Project } from "../types";

import {
  summariseProject,
  projectStatusLabels,
  formatTargetDate,
} from "../projectSummary";

import { WorkflowProgress } from "../../../components/WorkflowProgress";

interface Props {
  project: Project;
}

export function ProjectCard({ project }: Props) {
  const summary = summariseProject(project);

  return (
    <Paper
      component={Link}
      to={`/projects/${project.id}`}
      variant="outlined"
      sx={{
        display: "flex",
        flexDirection: "column",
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
      <Stack spacing={2.5} sx={{ flex: 1 }}>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              p: 1.25,
              borderRadius: 2,
              bgcolor: "#28756B14",
              color: "primary.main",
            }}
          >
            <AssignmentOutlined />
          </Box>

          <Chip
            size="small"
            variant="outlined"
            label={projectStatusLabels[summary.status]}
            color={
              summary.status === "completed"
                ? "success"
                : summary.status === "active"
                  ? "primary"
                  : "default"
            }
          />
        </Stack>

        <Box sx={{ flex: 1 }}>
          <Typography variant="h6">{project.name}</Typography>

          <Typography variant="body2" color="textSecondary">
            {project.description}
          </Typography>
        </Box>

        <Stack spacing={1}>
          <Stack
            direction="row"
            sx={{
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography variant="h5" color="success">
              {summary.completion}%
            </Typography>

            <Typography variant="body2" color="textSecondary">
              {summary.painted} of {summary.total} painted
            </Typography>
          </Stack>

          <WorkflowProgress summary={summary} />
        </Stack>

        {project.targetDate && (
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <CalendarTodayOutlined fontSize="small" color="action" />

            <Typography variant="caption" color="textSecondary">
              {formatTargetDate(project.targetDate)}
            </Typography>
          </Stack>
        )}
      </Stack>
    </Paper>
  );
}
