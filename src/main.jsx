// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterComponent><RouterComponent><ErrorBoundary>
      <React.Suspense fallback={<div style={{padding:16}}>Loading UI…</div>}>
        <App />
      </React.Suspense>
    </ErrorBoundary></RouterComponent></RouterComponent>
  </React.StrictMode>
);
