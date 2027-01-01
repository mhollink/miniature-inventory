import { Paper, Stack, Typography } from "@mui/material";

interface Props {
  title: string;
}

export function PlaceholderPage({ title }: Props) {
  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        {title}
      </Typography>

      <Paper variant="outlined" sx={{ p: 3 }}>
        <Typography color="textSecondary">
          This section is not implemented yet.
        </Typography>
      </Paper>
    </Stack>
  );
}
