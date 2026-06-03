import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext, type PokemonAnalisis } from '../context/AppContext';

export const DetallePokemon = () => {
	// Obtenemos el parámetro `name` de la URL para saber qué Pokémon pedir
	const { name } = useParams<{ name: string }>();
	// `navigate` se usa para volver a la página anterior
	const navigate = useNavigate();

	// Consumimos el contexto para poder agregar el Pokémon a la lista global
	// `agregarPokemon` añade el Pokémon seleccionado a la lista de análisis
	const contexto = useContext(AppContext);
	const agregarPokemon = contexto?.agregarPokemon || (() => {});
	const listaAnalisis = contexto?.listaAnalisis || [];

	// Estado local para guardar el detalle, carga y errores
	const [pokemon, setPokemon] = useState<PokemonAnalisis | null>(null);
	const [cargando, setCargando] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	// Efecto que hace la petición a la API cuando cambia `name`.
	// - Llama a `https://pokeapi.co/api/v2/pokemon/{name}`
	// - Mapea la respuesta a nuestra interfaz `PokemonAnalisis`
	// - Actualiza los estados `pokemon`, `cargando` y `error` según corresponda
	useEffect(() => {
		const obtenerDetalle = async () => {
			try {
				const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
				if (!respuesta.ok) {
					throw new Error('Pokémon no encontrado');
				}
				const datos = await respuesta.json();

				// Mapeamos los datos de la API a nuestra interfaz PokemonAnalisis
				const pokemonMapeado: PokemonAnalisis = {
					id: datos.id,
					name: datos.name,
					// Obtenemos la imagen frontal del Pokémon
					image: datos.sprites.other['official-artwork'].front_default || datos.sprites.front_default,
					height: datos.height,
					weight: datos.weight,
					// Extraemos los nombres de los tipos
					types: datos.types.map((t: any) => t.type.name),
				};

				setPokemon(pokemonMapeado);
			} catch (err) {
				setError(err instanceof Error ? err.message : 'Error al cargar detalles');
			} finally {
				setCargando(false);
			}
		};

		if (name) {
			obtenerDetalle();
		}
	}, [name]);

	// Manejo simple de estados: carga, error o ausencia de datos
	if (cargando) return <div className="loader">Cargando detalles...</div>;
	if (error) return <div className="error-message">Error: {error}</div>;
	if (!pokemon) return <div className="error-message">No hay datos</div>;

	// Verificar si el Pokémon ya está agregado en la lista global
	// Esto evita añadir duplicados y permite deshabilitar el botón
	const yaAgregado = listaAnalisis.some((p) => p.id === pokemon.id);

	return (
		<div>
			{/* Botón para volver: usa navigate(-1) para ir atrás en el historial */}
			<button onClick={() => navigate(-1)} style={{ marginBottom: '1rem', backgroundColor: 'transparent', border: '1px solid var(--primary-color)', color: 'var(--primary-color)' }}>
				← Volver
			</button>
            
			<div className="detail-container">
				{/* Nombre en mayúsculas para destacar */}
				<h2>{pokemon.name.toUpperCase()}</h2>
                
				{/* Imagen principal del Pokémon */}
				<img src={pokemon.image} alt={pokemon.name} className="detail-image" />
                
				{/* Lista de tipos (ej: agua, fuego) */}
				<div className="types-container">
					{pokemon.types.map((tipo) => (
						<span key={tipo} className="type-badge">{tipo}</span>
					))}
				</div>

				{/* Información adicional: altura y peso (convertidos a m/kg) */}
				<div className="detail-info">
					<div className="info-item">
						<strong>Altura:</strong> {pokemon.height / 10} m
					</div>
					<div className="info-item">
						<strong>Peso:</strong> {pokemon.weight / 10} kg
					</div>
				</div>

				{/* Botón para agregar el Pokémon a la lista de análisis */}
				{/*
				  - Llama a `agregarPokemon(pokemon)` desde el contexto.
				  - Se deshabilita si `yaAgregado` es true para evitar duplicados.
				  - Si ya está agregado, mostramos un mensaje confirmándolo.
				*/}
				<button 
					className="action-btn"
					onClick={() => agregarPokemon(pokemon)}
					disabled={yaAgregado}
				>
					{yaAgregado ? 'Ya en Análisis' : 'Agregar a Análisis'}
				</button>
				{yaAgregado && <p style={{ color: 'var(--success-color)', marginTop: '1rem' }}>Este Pokémon ya fue seleccionado.</p>}
			</div>
		</div>
	);
};
