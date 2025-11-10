//Interface de la barra de navegación

import { Link, useNavigate } from "react-router-dom";
import './Navbar.css';
import logo from '../imgs/logo3.jpg';

function Navbar({ isLoggedIn, user, setIsLoggedIn, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-brand">
          <img src={logo} alt="Logo" className="navbar-logo" />
          <h4>⚔︎La Gran Subasta de Westeros</h4>
        </div>
        <ul className="navbar-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/catalog">Subastas</Link></li>
          {!isLoggedIn && <li><Link to="/register">Registrarse</Link></li>}
          {isLoggedIn && <li><Link to="/perfil">Perfil</Link></li>}
        </ul>
        <div className="navbar-actions">
          {!isLoggedIn && (
            <button className="btn-secondary" onClick={() => navigate("/login")}>
              Iniciar Sesión
            </button>
          )}
          {isLoggedIn && (
            <button className="btn-logout" onClick={handleLogout}>
              Cerrar Sesión
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
