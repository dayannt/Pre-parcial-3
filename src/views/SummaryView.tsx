import { useContext } from 'react';
import { IncidentContext } from '../context/IncidentContext';

export const SummaryView = () => {
  const context = useContext(IncidentContext);
  
  if (!context) return null;
  
  const { incidents, featuredIncidents } = context;

  // Calculamos las estadísticas filtrando el arreglo general
  const total = incidents.length;
  const pending = incidents.filter(inc => inc.status === 'pending').length;
  const inProgress = incidents.filter(inc => inc.status === 'in-progress').length;
  const resolved = incidents.filter(inc => inc.status === 'resolved').length;
  const highPriority = incidents.filter(inc => inc.priority === 'high').length;
  const featured = featuredIncidents.length;

  return (
    <div className="summary-view">
      <h2>Resumen General</h2>
      <p>Estadísticas en tiempo real del equipo de soporte.</p>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total</h3>
          <p className="stat-number">{total}</p>
        </div>
        <div className="stat-card status-pending">
          <h3>Pendientes</h3>
          <p className="stat-number">{pending}</p>
        </div>
        <div className="stat-card status-in-progress">
          <h3>En Progreso</h3>
          <p className="stat-number">{inProgress}</p>
        </div>
        <div className="stat-card status-resolved">
          <h3>Resueltas</h3>
          <p className="stat-number">{resolved}</p>
        </div>
        <div className="stat-card">
          <h3>Destacadas</h3>
          <p className="stat-number">{featured}</p>
        </div>
        <div className="stat-card priority-high">
          <h3>Prioridad Alta</h3>
          <p className="stat-number">{highPriority}</p>
        </div>
      </div>
    </div>
  );
};
