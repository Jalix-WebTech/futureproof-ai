/**
 * File: src/main.tsx
 * Responsibility: React application bootstrap for the FutureProof AI MVP.
 * Dependencies: React DOM, global CSS, and the App component.
 * Business logic: None. Keeping bootstrap thin follows separation of concerns.
 * Potential improvements: Add error boundaries and performance instrumentation before production launch.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
