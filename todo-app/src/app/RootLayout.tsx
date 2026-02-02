import { Outlet } from "react-router-dom";
import { PageLoader } from "./PageLoader";
import { Suspense } from "react";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
