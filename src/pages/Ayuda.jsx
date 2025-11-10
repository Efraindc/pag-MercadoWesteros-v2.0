// interfaz de ayuda para los usuarios con preguntas frecuentes

import './Ayuda.css';

function Ayuda() {
  const preguntas = [
    {
      pregunta: "¿Cómo crear una cuenta?",
      respuesta: "Ve a la sección de registro, completa los campos con tu usuario, email y contraseña, y haz clic en 'Crear Cuenta'."
    },
    {
      pregunta: "¿Cómo pujar en una subasta?",
      respuesta: "Ingresa a sistema y comuniquese con un maestre para recibir asistencia."
    },
    {
      pregunta: "Olvidé mi contraseña, ¿qué hago?",
      respuesta: "Actualmente no contamos con recuperación automática. Contacta a un maestre para restablecer tu contraseña."
    },
    {
      pregunta: "¿Cómo recargar monedas?",
      respuesta: "En tu perfil, haz clic en 'Recargar Monedas', ingresa los datos solicitados y la cantidad a consignar. Confirma la transacción para actualizar tu saldo."
    }
  ];

  return (
    <div className="ayuda-container">
      <h2>Ayuda - Dudas Frecuentes</h2>
      <p className="ayuda-intro">
        Aquí encontrarás respuestas a las preguntas más comunes sobre el uso del sistema de subastas de Westeros.
      </p>

      <div className="ayuda-list">
        {preguntas.map((item, index) => (
          <div className="ayuda-item" key={index}>
            <h3>{item.pregunta}</h3>
            <p>{item.respuesta}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Ayuda;
