import { useId } from "react";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Divider,
  Stack,
  Typography,
} from "@mui/material";

import ExpandMoreOutlined from "@mui/icons-material/ExpandMoreOutlined";
import FolderOutlined from "@mui/icons-material/FolderOutlined";

import type { Group } from "../types";

import {
  summariseGroup,
  summariseModels,
  completionPercentage,
} from "../inventorySummary";

import { WorkflowProgress } from "../../../components/WorkflowProgress";

interface Props {
  group: Group;
  defaultExpanded?: boolean;
}

export function GroupCard({ group, defaultExpanded = false }: Props) {
  const id = useId();
  const summary = summariseGroup(group);

  return (
    <Accordion
      variant="outlined"
      disableGutters
      defaultExpanded={defaultExpanded}
      sx={{
        borderRadius: 2,
        "&::before": {
          display: "none",
        },
      }}
    >
      <AccordionSummary
        id={`${id}-header`}
        aria-controls={`${id}-content`}
        expandIcon={<ExpandMoreOutlined />}
        sx={{
          px: 2.5,
          "& .MuiAccordionSummary-content": {
            minWidth: 0,
            my: 2,
          },
        }}
      >
        <Stack component="span" spacing={2} sx={{ width: "100%", pr: 1 }}>
          <Stack
            component="span"
            direction="row"
            spacing={2}
            sx={{ alignItems: "center" }}
          >
            <FolderOutlined color="primary" />

            <Box component="span" sx={{ flex: 1 }}>
              <Typography
                component="span"
                fontWeight={600}
                sx={{ display: "block" }}
              >
                {group.name}
              </Typography>

              <Typography
                component="span"
                variant="body2"
                color="textSecondary"
              >
                {summary.total} miniatures
              </Typography>
            </Box>

            <Typography component="span" color="success" fontWeight={600}>
              {completionPercentage(summary)}%
            </Typography>
          </Stack>

          <Box component="span">
            <WorkflowProgress summary={summary} />
          </Box>
        </Stack>
      </AccordionSummary>

      <AccordionDetails sx={{ px: 2.5, pb: 2.5 }}>
        <Divider sx={{ mb: 2 }} />

        {group.models.length === 0 ? (
          <Typography color="textSecondary" variant="body2">
            No models have been added to this group.
          </Typography>
        ) : (
          <Stack spacing={2} divider={<Divider flexItem />}>
            {group.models.map((model) => {
              const modelSummary = summariseModels([model]);

              return (
                <Stack key={model.id} spacing={1.5}>
                  <Stack
                    direction="row"
                    sx={{
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography fontWeight={500}>{model.name}</Typography>

                    <Typography variant="body2" color="textSecondary">
                      {modelSummary.total} models
                    </Typography>
                  </Stack>

                  <WorkflowProgress summary={modelSummary} height={6} />

                  <Stack
                    direction="row"
                    spacing={2}
                    useFlexGap
                    sx={{ flexWrap: "wrap" }}
                  >
                    <Typography variant="caption" color="success">
                      {modelSummary.painted} painted
                    </Typography>

                    <Typography variant="caption" sx={{ color: "#A47624" }}>
                      {modelSummary.inProgress} in progress
                    </Typography>

                    <Typography variant="caption" color="textSecondary">
                      {modelSummary.unstarted} unstarted
                    </Typography>
                  </Stack>
                </Stack>
              );
            })}
          </Stack>
        )}
      </AccordionDetails>
    </Accordion>
  );
}
