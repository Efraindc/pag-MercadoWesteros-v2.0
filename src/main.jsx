//main: punto de entrada de la aplicacion React que renderiza el componente App en el DOM.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";  // <- Cambiado
import "./styles/variables.css";
import "./styles/global.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />  {/* <- Cambiado */}
  </StrictMode>
);
