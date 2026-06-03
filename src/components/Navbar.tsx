import { NavLink } from 'react-router-dom';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Soporte Tech</h2>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Inicio
        </NavLink>
        <NavLink to="/featured" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Destacadas
        </NavLink>
        <NavLink to="/summary" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Resumen
        </NavLink>
      </div>
    </nav>
  );
};
