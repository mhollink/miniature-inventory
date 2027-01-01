import { Box } from "@mui/material";
import type { InventorySummary } from "../features/inventory/types";
import { colors } from "../theme/theme";

interface Props {
  summary: InventorySummary;
  height?: number;
}

export function WorkflowProgress({ summary, height = 8 }: Props) {
  const segments = [
    {
      quantity: summary.painted,
      color: colors.painted,
    },
    {
      quantity: summary.inProgress,
      color: colors.inProgress,
    },
    {
      quantity: summary.unstarted,
      color: colors.unstarted,
    },
  ];

  return (
    <Box
      role="img"
      aria-label={
        `${summary.painted} painted, ` +
        `${summary.inProgress} in progress, ` +
        `${summary.unstarted} unstarted`
      }
      sx={{
        display: "flex",
        height,
        width: "100%",
        borderRadius: 99,
        overflow: "hidden",
        bgcolor: "action.hover",
      }}
    >
      {summary.total > 0 &&
        segments.map((segment) => (
          <Box
            key={segment.color}
            sx={{
              width: `${(segment.quantity / summary.total) * 100}%`,
              bgcolor: segment.color,
            }}
          />
        ))}
    </Box>
  );
}
