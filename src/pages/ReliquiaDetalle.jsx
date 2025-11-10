//Iterfaz de detalle de una reliquia específica

import { useParams, useNavigate } from "react-router-dom";
import { subastas } from "../data/mockData";
import "./ReliquiaDetalle.css";

function ReliquiaDetalle({ isLoggedIn }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const reliquia = subastas.find((item) => item.id.toString() === id);

  if (!reliquia) {
    return (
      <div className="detalle-error">
        <h2>Reliquia no encontrada ⚔️</h2>
        <button onClick={() => navigate("/catalog")} className="btn-volver">
          Volver al catálogo
        </button>
      </div>
    );
  }

  const handlePujar = () => {
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      alert(`Has pujado por "${reliquia.titulo}"`);
    }
  };

  return (
    <div className="detalle-page">
      <div className="detalle-container">
        <h1 className="detalle-titulo">{reliquia.titulo}</h1>
        <img src={reliquia.imagen} alt={reliquia.titulo} className="detalle-imagen" />

        <div className="detalle-info">
          <p><strong>Casa:</strong> {reliquia.casa}</p>
          <p><strong>Tipo:</strong> {reliquia.tipo_reliquia}</p>
          <p><strong>Descripción:</strong> {reliquia.descripcion}</p>
          <p><strong>Precio actual:</strong> {reliquia.precio_actual} monedas</p>
        </div>
        <div></div>
        <button className="btn-primary" onClick={handlePujar}>
          Pujar 🔱
        </button>

        <button className="btn-primary" onClick={() => navigate("/catalog")}>
          Volver al Catálogo
        </button>
      </div>
    </div>
  );
}

export default ReliquiaDetalle;
