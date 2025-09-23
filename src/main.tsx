import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import PropsPage from "./pages/PropsPage.tsx";

// el signo ! hace referencia a que el elemento root SIEMPRE va a existir
createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <PropsPage />
    </StrictMode>,
);
