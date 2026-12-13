import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// The whole look comes from line-ui: the hub has no styles of its own.
import { applyAutoDensity, applyLabels } from "line-ui";
import "line-ui/fonts.css";
import "line-ui/style.css";
import { App } from "./App";
import { AuthProvider } from "./auth";
import { ToastProvider } from "./toast";
import { LayoutProvider } from "./layout";
import { siteBase } from "./siteBase";

applyLabels({
  close: "Close",
  clear: "Clear",
  search: "Search",
  notFound: "Nothing found",
  loading: "Loading",
  copy: "Copy",
  copied: "Copied",
  expand: "Expand",
  collapse: "Collapse",
  enlarge: "Click to enlarge",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  zoomReset: "Reset zoom",
  remove: "Remove",
  menu: "Menu",
});
applyAutoDensity();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter basename={siteBase || undefined}>
      <AuthProvider>
        <ToastProvider>
          <LayoutProvider>
            <App />
          </LayoutProvider>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
