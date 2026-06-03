import { useContext } from 'react';
import { IncidentContext } from '../context/IncidentContext';
import { IncidentList } from '../components/IncidentList';

export const FeaturedView = () => {
  const context = useContext(IncidentContext);
  
  if (!context) return null;
  
  const { incidents, featuredIncidents } = context;

  // Solo mostramos las incidencias cuyo ID esté en el arreglo de destacadas
  const featuredList = incidents.filter(incident => 
    featuredIncidents.includes(incident.id)
  );

  return (
    <div>
      <h2>Incidencias Destacadas</h2>
      <p>Aquí puedes ver únicamente las incidencias que has marcado como importantes.</p>
      <IncidentList incidents={featuredList} />
    </div>
  );
};
