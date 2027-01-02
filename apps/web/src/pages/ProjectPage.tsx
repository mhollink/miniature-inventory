import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Link,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import { Link as RouterLink, useParams } from "react-router-dom";

import CalendarTodayOutlined from "@mui/icons-material/CalendarTodayOutlined";

import {
  summariseProject,
  projectStatusLabels,
  findProjectItemSource,
  formatTargetDate,
} from "../features/projects/projectSummary";

import { summariseQuantities } from "../features/inventory/inventorySummary";

import { WorkflowProgress } from "../components/WorkflowProgress";

import { mockProjects } from "../mocks/projects";
import { mockCollections } from "../mocks/inventory";

export function ProjectPage() {
  const { projectId } = useParams();

  const project = mockProjects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <Stack spacing={2}>
        <Alert severity="warning">
          The requested project could not be found.
        </Alert>

        <Box>
          <Button component={RouterLink} to="/projects" variant="outlined">
            Return to projects
          </Button>
        </Box>
      </Stack>
    );
  }

  const summary = summariseProject(project);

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
        <Link component={RouterLink} to="/projects" underline="hover">
          Projects
        </Link>

        <Typography color="textSecondary">{project.name}</Typography>
      </Breadcrumbs>

      {/* Project header */}
      <Stack spacing={1}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            alignItems: {
              xs: "flex-start",
              sm: "center",
            },
          }}
        >
          <Typography variant="h4" component="h1">
            {project.name}
          </Typography>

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

        <Typography color="textSecondary">{project.description}</Typography>

        {project.targetDate && (
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <CalendarTodayOutlined fontSize="small" color="action" />

            <Typography variant="body2" color="textSecondary">
              Target date: {formatTargetDate(project.targetDate)}
            </Typography>
          </Stack>
        )}
      </Stack>

      {/* Overall progress */}
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Stack spacing={3}>
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography variant="h6">Project progress</Typography>

              <Typography variant="body2" color="textSecondary">
                {summary.painted} of {summary.total} miniatures completed
              </Typography>
            </Box>

            <Typography variant="h4" color="success">
              {summary.completion}%
            </Typography>
          </Stack>

          <WorkflowProgress summary={summary} height={12} />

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

                <Typography variant="h5" sx={{ color: metric.color }}>
                  {metric.value}
                </Typography>
              </Box>
            ))}
          </Box>
        </Stack>
      </Paper>

      {/* Allocated miniatures */}
      <Stack spacing={2}>
        <Typography variant="h5" component="h2">
          Project miniatures
        </Typography>

        {project.items.length === 0 && (
          <Paper variant="outlined" sx={{ p: 3 }}>
            <Typography color="textSecondary">
              No miniatures have been allocated to this project.
            </Typography>
          </Paper>
        )}

        {project.items.map((item) => {
          const source = findProjectItemSource(mockCollections, item);

          const itemSummary = summariseQuantities([item.quantities]);

          return (
            <Paper
              key={`${item.collectionId}:${item.groupId}:${item.modelId}`}
              variant="outlined"
              sx={{ p: 2.5 }}
            >
              <Stack spacing={2}>
                <Stack
                  direction="row"
                  sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography fontWeight={600}>
                      {source?.model.name ?? "Unavailable model"}
                    </Typography>

                    {source && (
                      <Typography variant="body2" color="textSecondary">
                        <Link
                          component={RouterLink}
                          to={`/inventory/${source.collection.id}`}
                          underline="hover"
                        >
                          {source.collection.name}
                        </Link>

                        {" / "}
                        {source.group.name}
                      </Typography>
                    )}
                  </Box>

                  <Typography variant="h6" sx={{ ml: 2 }}>
                    {itemSummary.total}
                  </Typography>
                </Stack>

                <WorkflowProgress summary={itemSummary} />

                <Typography variant="caption" color="textSecondary">
                  {itemSummary.painted} painted · {itemSummary.inProgress} in
                  progress · {itemSummary.unstarted} unstarted
                </Typography>
              </Stack>
            </Paper>
          );
        })}
      </Stack>
    </Stack>
  );
}
