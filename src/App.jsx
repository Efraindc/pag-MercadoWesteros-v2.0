//App: archicho principal de la aplicacion React que configura las rutas y gestiona el estado de autenticacion del usuario.
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import ReliquiaDetalle from "./pages/ReliquiaDetalle";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Perfil from "./pages/Perfil";
import Recargar from "./pages/recargar";
import Foro from "./pages/foro";
import Maestres from "./pages/Mestres";
import Ayuda from "./pages/Ayuda";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null); // Estado para datos del usuario

  return (
    <BrowserRouter>
      <Navbar isLoggedIn={isLoggedIn} user={user} setIsLoggedIn={setIsLoggedIn} setUser={setUser} />
      <main className="main-content">
        <Routes>
          <Route path="/reliquia/:id" element={<ReliquiaDetalle isLoggedIn={isLoggedIn} />} />
          <Route path="/" element={<Home isLoggedIn={isLoggedIn} />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
          <Route path="/register" element={<Register setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
          <Route path="/perfil" element={<Perfil user={user} setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
          <Route path="/recargar" element={<Recargar user={user} setUser={setUser} />} />
          <Route path="/foro" element={<Foro />} />
          <Route path="/maestres" element={<Maestres />} />
          <Route path="/ayuda" element={<Ayuda />} />
          
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
