import DashboardOutlined from "@mui/icons-material/DashboardOutlined";
import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import AssignmentOutlined from "@mui/icons-material/AssignmentOutlined";
import TrackChangesOutlined from "@mui/icons-material/TrackChangesOutlined";
import BarChartOutlined from "@mui/icons-material/BarChartOutlined";
import PaletteOutlined from "@mui/icons-material/PaletteOutlined";
import MenuBookOutlined from "@mui/icons-material/MenuBookOutlined";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";

export interface NavigationItem {
  label: string;
  to: string;
  icon: typeof DashboardOutlined;
}

export const primaryNavigation: readonly NavigationItem[] = [
  {
    label: "Overview",
    to: "/",
    icon: DashboardOutlined,
  },
  {
    label: "Inventory",
    to: "/inventory",
    icon: Inventory2Outlined,
  },
  {
    label: "Projects",
    to: "/projects",
    icon: AssignmentOutlined,
  },
  {
    label: "Goals",
    to: "/goals",
    icon: TrackChangesOutlined,
  },
  {
    label: "Statistics",
    to: "/statistics",
    icon: BarChartOutlined,
  },
];

export const hobbyNavigation: readonly NavigationItem[] = [
  {
    label: "Paint storage",
    to: "/paint-storage",
    icon: PaletteOutlined,
  },
  {
    label: "Paint recipes",
    to: "/paint-recipes",
    icon: MenuBookOutlined,
  },
  {
    label: "Wishlist",
    to: "/wishlist",
    icon: ShoppingBagOutlined,
  },
];

export const settingsNavigation: NavigationItem = {
  label: "Settings",
  to: "/settings",
  icon: SettingsOutlined,
};
