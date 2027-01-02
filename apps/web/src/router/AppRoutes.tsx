import { Route, Routes } from "react-router-dom";

import { AppLayout } from "../layouts/AppLayout";
import { OverviewPage } from "../pages/OverviewPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CollectionPage } from "../pages/CollectionPage";
import { ProjectsPage } from "../pages/ProjectsPage";
import { ProjectPage } from "../pages/ProjectPage";
import { PlaceholderPage } from "../pages/PlaceholderPage";

import {
  primaryNavigation,
  hobbyNavigation,
  settingsNavigation,
} from "./navigation";

export function AppRoutes() {
  const implementedRoutes = ["/", "/inventory", "/projects"];

  const placeholderRoutes = [
    ...primaryNavigation.filter((item) => !implementedRoutes.includes(item.to)),
    ...hobbyNavigation,
    settingsNavigation,
  ];

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<OverviewPage />} />

        <Route path="/inventory" element={<InventoryPage />} />
        <Route path="/inventory/:collectionId" element={<CollectionPage />} />

        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:projectId" element={<ProjectPage />} />

        {placeholderRoutes.map((item) => (
          <Route
            key={item.to}
            path={item.to}
            element={<PlaceholderPage title={item.label} />}
          />
        ))}

        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Route>
    </Routes>
  );
}
