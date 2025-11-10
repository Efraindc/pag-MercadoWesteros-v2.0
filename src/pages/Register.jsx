// Interfaz de registro de usuario

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      setError("Por favor completa todos los campos");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      const data = await registerUser({
        username: formData.username,
        email: formData.email,
        password: formData.password
      });

      if (data.message && data.message.includes("ya registrado")) {
        setError(data.message);
        return;
      }

      alert("Usuario registrado correctamente. Ahora inicia sesión.");
      navigate("/login");

    } catch (err) {
      console.error(err);
      setError("Error al registrar usuario");
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2>Crear Cuenta</h2>
        <p>Únete a la Gran Subasta de Westeros y empieza a pujar por las reliquias más codiciadas</p>

        {error && <p className="register-error">{error}</p>}

        <form className="register-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Nombre de usuario"
            value={formData.username}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirmar contraseña"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <button type="submit" className="btn-primary">Registrarse</button>
        </form>

        <p className="login-footer">
          ¿Ya tienes cuenta? <span className="link" onClick={() => navigate("/login")}>Inicia Sesión</span>
        </p>
      </div>
    </div>
  );
}

export default Register;
