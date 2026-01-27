import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./auth/AuthProvider";
import { TodoProvider } from "./todos/TodoProvider";

import "./index.css";
import { router } from "./app/router";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <TodoProvider>
        <RouterProvider router={router} />
      </TodoProvider>
    </AuthProvider>
  </React.StrictMode>,
);
