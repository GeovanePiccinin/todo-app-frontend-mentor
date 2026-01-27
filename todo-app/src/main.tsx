import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./auth/AuthProvider";
import { TodoProvider } from "./todos/TodoProvider";
import { ThemeProvider } from "./theme/ThemeProvider";
import { Background } from "./layout/Background";

import "./index.css";
import { router } from "./app/router";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <TodoProvider>
        <ThemeProvider>
          <Background />
          <RouterProvider router={router} />
        </ThemeProvider>
      </TodoProvider>
    </AuthProvider>
  </React.StrictMode>,
);
