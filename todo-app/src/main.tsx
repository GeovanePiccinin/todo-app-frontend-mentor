import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Background } from "./layout/Background";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import "./index.css";
import { router } from "./app/router";
import { ThemeSync } from "./theme/ThemeSync";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <Background />
      <ThemeSync />
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
);
