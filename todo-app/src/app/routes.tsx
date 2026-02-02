import { type RouteObject } from "react-router-dom";
import { lazy } from "react";
import { RootLayout } from "./RootLayout";
import { ProtectedRoute } from "./ProtectedRoute";

import { RouteErrorFallback } from "../shared/RouteErrorFallback";

const LoginPage = lazy(() => import("../pages/LoginPage"));
const TodoPage = lazy(() => import("../pages/TodoPage"));

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        index: true,
        element: (
          <ProtectedRoute>
            <TodoPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
];
