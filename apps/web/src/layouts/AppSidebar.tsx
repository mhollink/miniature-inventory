import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Box,
  Collapse,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import MenuOpenOutlined from "@mui/icons-material/MenuOpenOutlined";
import MenuOutlined from "@mui/icons-material/MenuOutlined";
import CloseOutlined from "@mui/icons-material/CloseOutlined";
import FolderOutlined from "@mui/icons-material/FolderOutlined";
import ExpandMoreOutlined from "@mui/icons-material/ExpandMoreOutlined";
import ChevronRightOutlined from "@mui/icons-material/ChevronRightOutlined";

import {
  primaryNavigation,
  hobbyNavigation,
  settingsNavigation,
  type NavigationItem,
} from "../router/navigation";

import { mockCollections } from "../mocks/inventory";
import { colors } from "../theme/theme";

export const SIDEBAR_WIDTH = 250;
export const COLLAPSED_SIDEBAR_WIDTH = 72;

interface SidebarLinkProps {
  item: NavigationItem;
  collapsed: boolean;
  onNavigate?: () => void;
}

function SidebarLink({ item, collapsed, onNavigate }: SidebarLinkProps) {
  const Icon = item.icon;

  return (
    <Tooltip title={collapsed ? item.label : ""} placement="right">
      <ListItemButton
        component={NavLink}
        to={item.to}
        end
        aria-label={item.label}
        onClick={onNavigate}
        sx={{
          flexGrow: 0,
          flexShrink: 0,
          borderRadius: 1.5,
          minHeight: 40,
          px: collapsed ? 1 : 1.5,
          py: 0.75,
          justifyContent: collapsed ? "center" : "flex-start",
          color: colors.sidebarText,
          "&:hover": {
            bgcolor: "rgba(255,255,255,0.08)",
          },
          "&.active": {
            bgcolor: colors.sidebarActive,
            color: "#FFFFFF",
          },
          "&.active:hover": {
            bgcolor: colors.sidebarActive,
          },
        }}
      >
        <ListItemIcon
          sx={{
            minWidth: collapsed ? 0 : 38,
            color: "inherit",
          }}
        >
          <Icon fontSize="small" />
        </ListItemIcon>
        {!collapsed && (
          <ListItemText
            sx={{ minWidth: 0, my: 0 }}
            primary={
              <Typography variant="body2" noWrap>
                {item.label}
              </Typography>
            }
          />
        )}
      </ListItemButton>
    </Tooltip>
  );
}

interface SidebarProps {
  collapsed: boolean;
  mobile?: boolean;
  onToggle: () => void;
  onNavigate?: () => void;
}

export function AppSidebar({
  collapsed,
  mobile = false,
  onToggle,
  onNavigate,
}: SidebarProps) {
  const [collectionsExpanded, setCollectionsExpanded] = useState(true);

  return (
    <Stack
      component="nav"
      aria-label="Main navigation"
      sx={{
        width: collapsed ? COLLAPSED_SIDEBAR_WIDTH : SIDEBAR_WIDTH,
        height: "100%",
        minHeight: 0,
        bgcolor: colors.sidebar,
        color: "#FFFFFF",
        p: 1.5,
        boxSizing: "border-box",
        overflow: "hidden",
      }}
    >
      {/* Brand and collapse control */}
      <Stack
        direction="row"
        sx={{
          minHeight: 56,
          mb: 2,
          flexShrink: 0,
          justifyContent: collapsed ? "center" : "space-between",
          alignItems: "center",
        }}
      >
        {!collapsed && (
          <Stack direction="row" alignItems="center" spacing={1}>
            <Inventory2Outlined />

            <Typography fontWeight={700}>Mini Inventory</Typography>
          </Stack>
        )}

        <IconButton
          onClick={onToggle}
          aria-label={
            mobile
              ? "Close navigation"
              : collapsed
                ? "Expand sidebar"
                : "Collapse sidebar"
          }
          sx={{ color: "inherit" }}
        >
          {mobile ? (
            <CloseOutlined />
          ) : collapsed ? (
            <MenuOutlined />
          ) : (
            <MenuOpenOutlined />
          )}
        </IconButton>
      </Stack>

      {/* Scrollable navigation area */}
      <Box
        sx={{
          flex: "1 1 0",
          minHeight: 0,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        <List disablePadding>
          {primaryNavigation.map((item) => (
            <SidebarLink
              key={item.to}
              item={item}
              collapsed={collapsed}
              onNavigate={onNavigate}
            />
          ))}
        </List>

        <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,0.15)" }} />

        <List disablePadding>
          {hobbyNavigation.map((item) => (
            <SidebarLink
              key={item.to}
              item={item}
              collapsed={collapsed}
              onNavigate={onNavigate}
            />
          ))}
        </List>

        {!collapsed && (
          <>
            <Divider
              sx={{
                my: 2,
                borderColor: "rgba(255,255,255,0.15)",
              }}
            />

            <ListItemButton
              aria-expanded={collectionsExpanded}
              onClick={() => setCollectionsExpanded((expanded) => !expanded)}
              sx={{ color: colors.sidebarText }}
            >
              <ListItemText
                primary={
                  <Typography variant="caption" fontWeight={600}>
                    Collections
                  </Typography>
                }
              />

              {collectionsExpanded ? (
                <ExpandMoreOutlined fontSize="small" />
              ) : (
                <ChevronRightOutlined fontSize="small" />
              )}
            </ListItemButton>

            <Collapse in={collectionsExpanded}>
              <List disablePadding>
                {mockCollections.map((collection) => (
                  <SidebarLink
                    key={collection.id}
                    item={{
                      label: collection.name,
                      to: `/inventory/${collection.id}`,
                      icon: FolderOutlined,
                    }}
                    collapsed={false}
                    onNavigate={onNavigate}
                  />
                ))}
              </List>
            </Collapse>
          </>
        )}
      </Box>

      <Box sx={{ flexShrink: 0 }}>
        <Divider
          sx={{
            my: 1.5,
            borderColor: "rgba(255,255,255,0.15)",
          }}
        />

        <SidebarLink
          item={settingsNavigation}
          collapsed={collapsed}
          onNavigate={onNavigate}
        />
      </Box>
    </Stack>
  );
}
