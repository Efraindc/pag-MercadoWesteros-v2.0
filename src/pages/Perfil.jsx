//Interfaz de usuario para ver el perfil del usuario

import { useNavigate } from "react-router-dom";
import './Perfil.css';

function Perfil({ user, setUser }) {
  const navigate = useNavigate();

  return (
    <div className="perfil-page">
      <div className="perfil-container">
        <h2>Perfil de Usuario</h2>

        {user ? (
          <div className="perfil-info">
            <p><strong>Nombre:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Puntos:</strong> {user.points}</p>
            <p><strong>Monedas:</strong> {user.coins}</p>

            <button className="btn-primary" onClick={() => navigate("/catalog")}>
              Ir a pujar
            </button>
            <button className="btn-primary" onClick={() => navigate("/recargar")}>
              Recargar Monedas
            </button>
            <button className="btn-primary" onClick={() => navigate("/foro")}>
              Sesión de preguntas
            </button>
          </div>
        ) : (
          <p>No has iniciado sesión. Por favor <a href="/login">Inicia sesión</a>.</p>
        )}
      </div>
    </div>
  );
}

export default Perfil;
