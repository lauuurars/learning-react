import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import PropsPage from "./pages/PropsPage.tsx";

// el signo ! hace referencia a que el elemento root SIEMPRE va a existir
//strictmode evita errores o bugs de la aplicación, actualiza 2 veces el elemento, pq compara la versión inicial
//ofrece una capa de seguriddad.
createRoot(document.getElementById("root")!).render(
    <StrictMode> 
        <PropsPage />
    </StrictMode>,
);
