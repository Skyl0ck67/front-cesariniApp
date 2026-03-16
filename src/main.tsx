import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CesariniApp } from "./CesariniApp";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CesariniApp />
  </StrictMode>,
);
