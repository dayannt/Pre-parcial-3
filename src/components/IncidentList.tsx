import type { Incident } from '../types';
import { IncidentCard } from './IncidentCard';

interface Props {
  incidents: Incident[];
}

export const IncidentList = ({ incidents }: Props) => {
  if (incidents.length === 0) {
    return <p className="no-results">No se encontraron incidencias.</p>;
  }

  return (
    <div className="incident-list">
      {/* Mapeamos el arreglo de incidencias para renderizar una tarjeta por cada una */}
      {incidents.map(incident => (
        <IncidentCard key={incident.id} incident={incident} />
      ))}
    </div>
  );
};
