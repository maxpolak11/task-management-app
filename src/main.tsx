import "./index.css";

import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import AppProviders from "./context/AppProviders";
import { router } from "./router";

// Db password: @#dBwg-#x5gKC#8
ReactDOM.createRoot(document.getElementById("root")!).render(
  <AppProviders>
    <RouterProvider router={router} />
  </AppProviders>,
);
