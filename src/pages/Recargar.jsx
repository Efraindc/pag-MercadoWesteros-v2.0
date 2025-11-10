//Interfaz para recargar monedas en la cuenta del usuario

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Recargar.css";

function Recargar({ user, setUser }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    cantidad: "",
    tarjeta: "",
    nombreCompleto: "",
    username: user?.name || "",
  });
  const [mensaje, setMensaje] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cantidad = parseInt(formData.cantidad);

    if (isNaN(cantidad) || cantidad <= 0) {
      setMensaje("Ingresa una cantidad válida");
      return;
    }

    // Actualizamos monedas del usuario
    setUser({ ...user, coins: user.coins + cantidad });

    setMensaje(`¡Transacción exitosa! Se agregaron ${cantidad} monedas.`);
    setFormData({ ...formData, cantidad: "" });
  };

  return (
    <div className="recargar-page">
      <div className="recargar-container">
        <h2>Recargar Monedas</h2>
        <form className="recargar-form" onSubmit={handleSubmit}>
          <input
            type="number"
            name="cantidad"
            placeholder="Cantidad de monedas"
            value={formData.cantidad}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="tarjeta"
            placeholder="Número de tarjeta"
            value={formData.tarjeta}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="nombreCompleto"
            placeholder="Nombre completo"
            value={formData.nombreCompleto}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="username"
            placeholder="Usuario"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <button type="submit" className="btn-primary">Hacer Transacción</button>
        </form>
        {mensaje && <p className="mensaje">{mensaje}</p>}
        <button className="btn-secondary" onClick={() => navigate("/perfil")}>Volver al Perfil</button>
      </div>
    </div>
  );
}

export default Recargar;
