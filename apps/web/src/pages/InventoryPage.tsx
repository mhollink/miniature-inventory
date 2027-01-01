import { useState } from "react";

import {
  Box,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SearchOutlined from "@mui/icons-material/SearchOutlined";

import { CollectionCard } from "../features/inventory/components/CollectionCard";
import { summariseInventory } from "../features/inventory/inventorySummary";
import { mockCollections } from "../mocks/inventory";

export function InventoryPage() {
  const [search, setSearch] = useState("");

  const summary = summariseInventory(mockCollections);
  const query = search.trim().toLowerCase();

  const collections = mockCollections
    .filter((collection) => collection.name.toLowerCase().includes(query))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" component="h1">
          Inventory
        </Typography>

        <Typography color="textSecondary">
          {mockCollections.length} collections ·{" "}
          {summary.total.toLocaleString()} miniatures
        </Typography>
      </Box>

      <TextField
        fullWidth
        size="small"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search collections..."
        slotProps={{
          htmlInput: {
            "aria-label": "Search collections",
          },
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchOutlined />
              </InputAdornment>
            ),
          },
        }}
        sx={{
          maxWidth: 420,
          bgcolor: "background.paper",
        }}
      />

      {collections.length === 0 ? (
        <Paper variant="outlined" sx={{ p: 3 }}>
          <Typography color="textSecondary">
            {mockCollections.length === 0
              ? "You have not created any collections yet."
              : "No collections match your search."}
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
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </Box>
      )}
    </Stack>
  );
}
