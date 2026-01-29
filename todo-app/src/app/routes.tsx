import { type RouteObject, redirect } from "react-router-dom";
import { lazy, Suspense } from "react";
import { ProtectedRoute } from "./ProtectedRoute";
import { PageLoader } from "./PageLoader";

const LoginPage = lazy(() => import("../pages/LoginPage"));
const TodoPage = lazy(() => import("../pages/TodoPage"));

export const routes: RouteObject[] = [
  {
    path: "/login",
    element: (
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    ),
  },
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Suspense fallback={<PageLoader />}>
          <TodoPage />
        </Suspense>
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    loader: () => redirect("/"),
  },
];
