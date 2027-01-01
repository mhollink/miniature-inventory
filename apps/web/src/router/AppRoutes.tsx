import { Route, Routes, useParams } from "react-router-dom";

import { AppLayout } from "../layouts/AppLayout";
import { OverviewPage } from "../pages/OverviewPage";
import { PlaceholderPage } from "../pages/PlaceholderPage";

import {
  primaryNavigation,
  hobbyNavigation,
  settingsNavigation,
} from "./navigation";

import { mockCollections } from "../mocks/inventory";

function CollectionPage() {
  const { collectionId } = useParams();

  const collection = mockCollections.find((item) => item.id === collectionId);

  return <PlaceholderPage title={collection?.name ?? "Collection not found"} />;
}

export function AppRoutes() {
  const placeholderRoutes = [
    ...primaryNavigation.filter((item) => item.to !== "/"),
    ...hobbyNavigation,
    settingsNavigation,
  ];

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<OverviewPage />} />

        {placeholderRoutes.map((item) => (
          <Route
            key={item.to}
            path={item.to}
            element={<PlaceholderPage title={item.label} />}
          />
        ))}

        <Route path="/inventory/:collectionId" element={<CollectionPage />} />

        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Route>
    </Routes>
  );
}
