import "./index.css";

import { QueryClientProvider } from "@tanstack/react-query";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { AppDataProvider } from "./context/AppDataProvider";
import AppProviders from "./context/AppProviders";
import { queryClient } from "./lib/queryClient";
import { router } from "./router";

// Db password: @#dBwg-#x5gKC#8
ReactDOM.createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <AppProviders>
      <AppDataProvider>
        <RouterProvider router={router} />
      </AppDataProvider>
    </AppProviders>
  </QueryClientProvider>,
);
