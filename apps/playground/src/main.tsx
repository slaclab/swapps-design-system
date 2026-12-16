import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./carbon.scss";
import "@swapps/ui/styles";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
