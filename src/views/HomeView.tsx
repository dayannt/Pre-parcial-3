import { useContext } from 'react';
import { IncidentContext } from '../context/IncidentContext';
import { Filters } from '../components/Filters';
import { IncidentList } from '../components/IncidentList';

export const HomeView = () => {
  const context = useContext(IncidentContext);
  
  if (!context) return null;
  
  const { incidents, filters } = context;

  // Filtramos la lista basándonos en los filtros seleccionados
  const filteredIncidents = incidents.filter(incident => {
    // Si el filtro está vacío, pasa. Si tiene un valor, debe coincidir.
    const matchCategory = filters.category === '' || incident.category === filters.category;
    const matchPriority = filters.priority === '' || incident.priority === filters.priority;
    const matchStatus = filters.status === '' || incident.status === filters.status;
    
    // Todos los filtros deben cumplirse a la vez (combinación)
    return matchCategory && matchPriority && matchStatus;
  });

  return (
    <div>
      <h2>Todas las Incidencias</h2>
      <Filters />
      <IncidentList incidents={filteredIncidents} />
    </div>
  );
};
