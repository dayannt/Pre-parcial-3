import { useContext } from 'react';
import { IncidentContext } from '../context/IncidentContext';

export const Filters = () => {
  const context = useContext(IncidentContext);
  
  if (!context) return null;
  
  const { filters, setFilters } = context;

  // Función para manejar el cambio en cualquier select
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Actualizamos solo el filtro que cambió, manteniendo los demás
    setFilters({ ...filters, [name]: value });
  };

  return (
    <div className="filters-container">
      <h3>Filtros</h3>
      <div className="filters-grid">
        {/* Filtro por Categoría */}
        <select name="category" value={filters.category} onChange={handleChange}>
          <option value="">Todas las categorías</option>
          <option value="network">Red (Network)</option>
          <option value="hardware">Hardware</option>
          <option value="software">Software</option>
        </select>
        
        {/* Filtro por Prioridad */}
        <select name="priority" value={filters.priority} onChange={handleChange}>
          <option value="">Todas las prioridades</option>
          <option value="high">Alta</option>
          <option value="medium">Media</option>
          <option value="low">Baja</option>
        </select>
        
        {/* Filtro por Estado */}
        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="">Todos los estados</option>
          <option value="pending">Pendiente</option>
          <option value="in-progress">En Progreso</option>
          <option value="resolved">Resuelta</option>
        </select>
      </div>
    </div>
  );
};
