import { useContext } from 'react';
import type { Incident } from '../types';
import { IncidentContext } from '../context/IncidentContext';

interface Props {
  incident: Incident;
}

export const IncidentCard = ({ incident }: Props) => {
  // Obtenemos las funciones del contexto
  const context = useContext(IncidentContext);
  
  if (!context) return null; // Por si acaso no hay contexto
  
  const { updateIncidentStatus, addFeatured, removeFeatured, featuredIncidents } = context;
  
  // Verificamos si esta incidencia es destacada
  const isFeatured = featuredIncidents.includes(incident.id);

  return (
    <div className="incident-card">
      <h3>{incident.title}</h3>
      <p>{incident.description}</p>
      
      <div className="details">
        <span className={`badge category-${incident.category}`}>{incident.category}</span>
        <span className={`badge priority-${incident.priority}`}>{incident.priority}</span>
        <span className={`badge status-${incident.status}`}>{incident.status}</span>
      </div>
      
      <div className="actions">
        {/* Select para cambiar el estado de la incidencia */}
        <select 
          value={incident.status} 
          onChange={(e) => updateIncidentStatus(incident.id, e.target.value)}
        >
          <option value="pending">Pendiente</option>
          <option value="in-progress">En Progreso</option>
          <option value="resolved">Resuelta</option>
        </select>
        
        {/* Botón para destacar o quitar de destacadas */}
        {isFeatured ? (
          <button onClick={() => removeFeatured(incident.id)} className="btn-remove">
            Quitar Destacado
          </button>
        ) : (
          <button onClick={() => addFeatured(incident.id)} className="btn-add">
            Destacar
          </button>
        )}
      </div>
    </div>
  );
};
