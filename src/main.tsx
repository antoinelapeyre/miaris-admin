import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { getRouter } from "./router";
import "./styles.css";

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}

const rootElement = document.getElementById("root")!;

if (!rootElement.innerHTML) {
  const router = getRouter();
  createRoot(rootElement).render(
    <StrictMode>
      <router.Provider />
    </StrictMode>,
  );
}