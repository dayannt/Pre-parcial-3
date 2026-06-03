import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { IncidentProvider } from './context/IncidentContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Envolvemos toda la aplicación con nuestro proveedor de estado global */}
    <IncidentProvider>
      <App />
    </IncidentProvider>
  </StrictMode>,
);
