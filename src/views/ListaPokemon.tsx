import { useEffect, useState } from 'react';
import { TarjetaPokemon } from '../components/TarjetaPokemon';

// Interfaz para la respuesta de la API del listado
interface ApiResponse {
	results: { name: string; url: string }[];
}

// Componente `ListaPokemon`:
// - Recupera una lista de Pokémon desde la PokéAPI al montar.
// - Permite filtrar por nombre localmente con un input.
// - Muestra cada Pokémon usando el componente `TarjetaPokemon`.
export const ListaPokemon = () => {
	// Estados para manejar la lista de Pokémon, el estado de carga y errores
	const [pokemon, setPokemon] = useState<{ name: string; url: string }[]>([]);
	const [cargando, setCargando] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	// Estado para el filtro/búsqueda simple por nombre
	const [busqueda, setBusqueda] = useState<string>('');

	// Efecto para consumir la API al montar el componente
	// - Hace fetch a `pokemon?limit=20` y guarda el resultado en `pokemon`
	// - Actualiza `cargando` y `error` según corresponda
	useEffect(() => {
		const obtenerPokemon = async () => {
			try {
				// Petición a la PokéAPI limitando a 20 resultados
				const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
				if (!respuesta.ok) {
					throw new Error('Error al obtener los datos de la API');
				}
				const datos: ApiResponse = await respuesta.json();
				setPokemon(datos.results);
			} catch (err) {
				// Manejo de errores básicos
				setError(err instanceof Error ? err.message : 'Error desconocido');
			} finally {
				// Finalizamos el estado de carga
				setCargando(false);
			}
		};

		obtenerPokemon();
	}, []);

	// Filtramos la lista de forma local basándonos en la búsqueda
	// Esto permite buscar sin hacer más peticiones a la API
	const pokemonFiltrados = pokemon.filter((p) =>
		p.name.toLowerCase().includes(busqueda.toLowerCase())
	);

	// Renderizado condicional para estado de carga y errores
	if (cargando) return <div className="loader">Cargando Pokémon...</div>;
	if (error) return <div className="error-message">Error: {error}</div>;

	return (
		<div>
			<h2>Listado de Pokémon</h2>

			{/* Buscador simple (Filtro local) */}
			<div className="search-container">
				<input
					type="text"
					className="search-input"
					placeholder="Buscar Pokémon por nombre..."
					value={busqueda}
					onChange={(e) => setBusqueda(e.target.value)}
				/>
			</div>

			{/* Validación: mostrar mensaje si no hay datos disponibles */}
			{pokemonFiltrados.length === 0 ? (
				<p style={{ textAlign: 'center' }}>No se encontraron Pokémon con ese nombre.</p>
			) : (
				<div className="pokemon-grid">
					{/* Renderizamos cada elemento de la lista usando el componente reutilizable */}
					{pokemonFiltrados.map((p) => (
						<TarjetaPokemon key={p.name} name={p.name} url={p.url} />
					))}
				</div>
			)}
		</div>
	);
};
