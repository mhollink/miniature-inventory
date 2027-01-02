import { useState } from "react";

import { Box, Paper, Stack, Tab, Tabs, Typography } from "@mui/material";

import { ProjectCard } from "../features/projects/components/ProjectCard";
import { summariseProject } from "../features/projects/projectSummary";
import type { ProjectStatus } from "../features/projects/types";

import { mockProjects } from "../mocks/projects";

type ProjectFilter = "all" | ProjectStatus;

const filters: {
  value: ProjectFilter;
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "planned", label: "Planned" },
  { value: "completed", label: "Completed" },
];

export function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  const projects = mockProjects.map((project) => ({
    project,
    summary: summariseProject(project),
  }));

  const countByFilter = (value: ProjectFilter) =>
    value === "all"
      ? projects.length
      : projects.filter(({ summary }) => summary.status === value).length;

  const filteredProjects = projects.filter(
    ({ summary }) => filter === "all" || summary.status === filter,
  );

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" component="h1">
          Hobby projects
        </Typography>

        <Typography color="textSecondary">
          {projects.length} projects · {countByFilter("active")} active
        </Typography>
      </Box>

      <Tabs
        value={filter}
        onChange={(_, value: ProjectFilter) => setFilter(value)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        aria-label="Filter projects by status"
        sx={{
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        {filters.map((item) => (
          <Tab
            key={item.value}
            value={item.value}
            label={`${item.label} (${countByFilter(item.value)})`}
          />
        ))}
      </Tabs>

      {filteredProjects.length === 0 ? (
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography color="textSecondary">
            No projects match the selected status.
          </Typography>
        </Paper>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              md: "repeat(2, minmax(0, 1fr))",
              xl: "repeat(3, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          {filteredProjects.map(({ project }) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </Box>
      )}
    </Stack>
  );
}
