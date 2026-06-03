import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { ListaPokemon } from './views/ListaPokemon';
import { DetallePokemon } from './views/DetallePokemon';
import { Analisis } from './views/Analisis';
import { AppContext } from './context/AppContext';

function App() {
	// Consumimos el contexto directamente usando useContext
	const contexto = useContext(AppContext);
	const listaAnalisis = contexto ? contexto.listaAnalisis : [];

	return (
		<Router>
			<div className="app-container">
				{/* Barra de navegación principal */}
				<header className="navbar">
					<h1>PokéLab</h1>
					<nav className="nav-links">
						<NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
							Inicio
						</NavLink>
						<NavLink to="/analysis" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
							Análisis ({listaAnalisis.length})
						</NavLink>
					</nav>
				</header>

				{/* Contenedor principal de rutas */}
				<main style={{ marginTop: '2rem' }}>
					<Routes>
						{/* Ruta: Listado de Pokémon */}
						<Route path="/" element={<ListaPokemon />} />
						{/* Ruta: Detalle del Pokémon seleccionado */}
						<Route path="/pokemon/:name" element={<DetallePokemon />} />
						{/* Ruta: Lista de análisis seleccionada */}
						<Route path="/analysis" element={<Analisis />} />
					</Routes>
				</main>
			</div>
		</Router>
	);
}

export default App;
