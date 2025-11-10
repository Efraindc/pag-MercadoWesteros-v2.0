//Interfaz de los maestres, usuarios con experiencia en el sistema 

import { useNavigate } from "react-router-dom";
import './Maestres.css';

function Maestres() {
  const navigate = useNavigate();

  const maestros = [
    {
      username: "Jagger1117",
      info: "Experto en estrategias de subasta y conocimiento profundo de las reliquias de Poniente."
    },
    {
      username: "Diazcarr25",
      info: "Con gran trayectoria en pujas, asesorando a los usuarios y resolviendo dudas complejas."
    },
    {
      username: "JulianaRmz",
      info: "Especialista en evaluación de tesoros y mentor de nuevos participantes en la subasta."
    }
  ];

  return (
    <div className="maestres-page">
      <div className="maestres-container">
        <h2>Maestres de La Gran Subasta</h2>
        
        {/* Texto explicativo sobre los maestres */}
        <p className="maestres-intro">
          Los maestres son usuarios altamente experimentados dentro del sistema de subastas de Westeros. 
          Su conocimiento y reputación les permite guiar a otros participantes, resolver dudas en el foro, 
          y asegurar que la comunidad participe de manera justa y efectiva.
        </p>

        <div className="maestres-grid">
          {maestros.map((maestro, index) => (
            <div key={index} className="maestre-card">
              <h3>{maestro.username}</h3>
              <p>{maestro.info}</p>
              <button 
                className="btn-primary"
              >
                ༺𓆩༒︎𓆪༻
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Maestres;
