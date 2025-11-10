//Interfaz de foro para que los usuarios puedan hacer preguntas y recibir respuestas.

import { useState } from "react";
import './Foro.css';

function Foro() {
  // Estado de preguntas
  const [preguntas, setPreguntas] = useState([
    { id: 1, pregunta: "¿Cómo pujar por una reliquia?", respuesta: "Debes ir al catálogo y seleccionar la subasta." },
    { id: 2, pregunta: "¿Se puede retractar una puja?", respuesta: "No, una vez realizada la puja no se puede cambiar." },
  ]);

  const [nuevaPregunta, setNuevaPregunta] = useState("");

  const handleAgregarPregunta = () => {
    if(nuevaPregunta.trim() === "") return;
    const nueva = {
      id: preguntas.length + 1,
      pregunta: nuevaPregunta,
      respuesta: null // sin respuesta aún
    };
    setPreguntas([...preguntas, nueva]);
    setNuevaPregunta("");
  };

  return (
    <div className="foro-page">
      <div className="foro-container">
        <h2>Foro de Preguntas</h2>

        <div className="preguntas-list">
          {preguntas.map(p => (
            <div key={p.id} className="pregunta-card">
              <p><strong>Pregunta:</strong> {p.pregunta}</p>
              <p><strong>Respuesta:</strong> {p.respuesta ? p.respuesta : "Pendiente de respuesta"}</p>
            </div>
          ))}
        </div>

        <div className="nuevo-pregunta">
          <h3>Haz tu pregunta</h3>
          <textarea
            value={nuevaPregunta}
            onChange={(e) => setNuevaPregunta(e.target.value)}
            placeholder="Escribe tu pregunta aquí..."
          />
          <button className="btn-primary" onClick={handleAgregarPregunta}>
            Publicar Pregunta
          </button>
        </div>
      </div>
    </div>
  );
}

export default Foro;
