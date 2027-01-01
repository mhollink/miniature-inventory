import { useState } from "react";
import { Outlet } from "react-router-dom";
import {
  Box,
  Container,
  Drawer,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import MenuOutlined from "@mui/icons-material/MenuOutlined";

import { AppSidebar, SIDEBAR_WIDTH } from "./AppSidebar";

import { colors } from "../theme/theme";

export function AppLayout() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box sx={{ display: "flex", minHeight: "100dvh" }}>
      {!isMobile && (
        <Box
          component="aside"
          sx={{
            position: "sticky",
            top: 0,
            height: "100dvh",
            flexShrink: 0,
          }}
        >
          <AppSidebar
            collapsed={collapsed}
            onToggle={() => setCollapsed((value) => !value)}
          />
        </Box>
      )}

      {isMobile && (
        <Drawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          slotProps={{
            paper: {
              sx: {
                width: SIDEBAR_WIDTH,
                bgcolor: colors.sidebar,
              },
            },
          }}
        >
          <AppSidebar
            mobile
            collapsed={false}
            onToggle={() => setMobileOpen(false)}
            onNavigate={() => setMobileOpen(false)}
          />
        </Drawer>
      )}

      <Box sx={{ flex: 1, minWidth: 0 }}>
        {isMobile && (
          <Stack
            component="header"
            direction="row"
            spacing={2}
            sx={{
              position: "sticky",
              top: 0,
              zIndex: theme.zIndex.appBar,
              bgcolor: colors.sidebar,
              color: "#FFFFFF",
              px: 2,
              py: 1.5,
              alignItems: "center",
            }}
          >
            <IconButton
              color="inherit"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <MenuOutlined />
            </IconButton>

            <Typography fontWeight={600}>Miniature Inventory</Typography>
          </Stack>
        )}

        <Container
          component="main"
          maxWidth="xl"
          sx={{
            px: { xs: 2, md: 4 },
            py: { xs: 3, md: 4 },
          }}
        >
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
}
