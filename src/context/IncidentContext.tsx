import { createContext, useState } from 'react';
import type { Incident, Filters } from '../types';

// Datos iniciales (10 incidencias de ejemplo)
const initialIncidents: Incident[] = [
  { id: 1, title: "Error de conexión", description: "No se puede acceder al servidor", category: "network", priority: "high", status: "pending" },
  { id: 2, title: "Pantalla azul", description: "El equipo se reinicia solo", category: "hardware", priority: "high", status: "in-progress" },
  { id: 3, title: "Olvido de contraseña", description: "Usuario bloqueado en el sistema", category: "software", priority: "low", status: "resolved" },
  { id: 4, title: "Lentitud en red", description: "Las descargas van muy lentas", category: "network", priority: "medium", status: "pending" },
  { id: 5, title: "Impresora atascada", description: "No imprime en el piso 2", category: "hardware", priority: "medium", status: "in-progress" },
  { id: 6, title: "Falla de VPN", description: "Error al conectar desde casa", category: "network", priority: "high", status: "resolved" },
  { id: 7, title: "Licencia expirada", description: "Office pide activación", category: "software", priority: "low", status: "pending" },
  { id: 8, title: "Disco duro lleno", description: "Espacio insuficiente en C:", category: "hardware", priority: "medium", status: "pending" },
  { id: 9, title: "Correo no envía", description: "Correos se quedan en bandeja de salida", category: "software", priority: "high", status: "in-progress" },
  { id: 10, title: "Router apagado", description: "Sin luces en el router principal", category: "network", priority: "high", status: "pending" }
];

// Definición de lo que tendrá nuestro contexto
interface IncidentContextType {
  incidents: Incident[];
  featuredIncidents: number[];
  filters: Filters;
  setFilters: (filters: Filters) => void;
  updateIncidentStatus: (id: number, status: string) => void;
  addFeatured: (id: number) => void;
  removeFeatured: (id: number) => void;
}

// Creamos el contexto con un valor por defecto nulo
export const IncidentContext = createContext<IncidentContextType | null>(null);

// Componente proveedor que envolverá a nuestra app
export const IncidentProvider = ({ children }: { children: React.ReactNode }) => {
  // Estado para todas las incidencias
  const [incidents, setIncidents] = useState<Incident[]>(initialIncidents);
  
  // Estado para los IDs de incidencias destacadas
  const [featuredIncidents, setFeaturedIncidents] = useState<number[]>([]);
  
  // Estado para los filtros actuales
  const [filters, setFilters] = useState<Filters>({ category: '', priority: '', status: '' });

  // Función para cambiar el estado de una incidencia (pending, in-progress, resolved)
  const updateIncidentStatus = (id: number, status: string) => {
    setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status } : inc));
  };

  // Función para añadir una incidencia a destacadas (evitando duplicados)
  const addFeatured = (id: number) => {
    if (!featuredIncidents.includes(id)) {
      setFeaturedIncidents(prev => [...prev, id]);
    }
  };

  // Función para quitar una incidencia de destacadas
  const removeFeatured = (id: number) => {
    setFeaturedIncidents(prev => prev.filter(featId => featId !== id));
  };

  return (
    <IncidentContext.Provider value={{
      incidents,
      featuredIncidents,
      filters,
      setFilters,
      updateIncidentStatus,
      addFeatured,
      removeFeatured
    }}>
      {children}
    </IncidentContext.Provider>
  );
};
