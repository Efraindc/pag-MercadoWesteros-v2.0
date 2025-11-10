//Router: Componente que define las rutas de la aplicación
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "../App.jsx";
import Catalog from "../pages/Catalog.jsx";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/catalog" element={<Catalog />} />
      </Routes>
    </BrowserRouter>
  );
}
