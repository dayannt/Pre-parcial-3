import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Link } from 'react-router-dom';

export const Analisis = () => {
	// Componente `Analisis`:
	// Muestra los Pokémon que el usuario agregó para analizar.
	// Permite ver un resumen y eliminar elementos de la lista.

	// Consumimos el contexto global para obtener datos y funciones.
	// Si el contexto no está disponible (por seguridad), usamos valores por defecto.
	const contexto = useContext(AppContext);
	// `listaAnalisis` contiene los Pokémon seleccionados (o array vacío si no hay contexto).
	const listaAnalisis = contexto?.listaAnalisis || [];
	// `eliminarPokemon` es la función que borra un Pokémon por id.
	// Si no existe el contexto, asignamos una función vacía para evitar errores al hacer click.
	const eliminarPokemon = contexto?.eliminarPokemon || (() => {});

	return (
		<div>
			<h2>Laboratorio de Análisis</h2>
			
			{/* Resumen calculado desde el estado global */}
			<div className="analysis-summary">
				<h3>Resumen de Selección</h3>
				<p>Total de Pokémon seleccionados: <strong>{listaAnalisis.length} / 4</strong></p>
			</div>

			{listaAnalisis.length === 0 ? (
				<div style={{ textAlign: 'center', padding: '2rem' }}>
					<p>No hay Pokémon en la lista de análisis.</p>
					<Link to="/">
						<button style={{ marginTop: '1rem' }}>Explorar Pokémon</button>
					</Link>
				</div>
			) : (
				<div className="pokemon-grid">
					{/* Lista renderizada de Pokémons seleccionados */}
					{listaAnalisis.map((pokemon) => (
						<div key={pokemon.id} className="pokemon-card">
							<img src={pokemon.image} alt={pokemon.name} className="pokemon-image" />
							<h3>{pokemon.name}</h3>
							<div style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
								<p>Altura: {pokemon.height / 10} m</p>
								<p>Peso: {pokemon.weight / 10} kg</p>
							</div>
							<div className="types-container" style={{ margin: '0.5rem 0' }}>
								{pokemon.types.map((t) => (
									<span key={t} className="type-badge" style={{ fontSize: '0.7rem' }}>{t}</span>
								))}
							</div>
							{/* Botón para eliminar el Pokémon del estado global */}
							{/*
							  Al hacer click llamamos a `eliminarPokemon(id)` que viene del contexto.
							  Esto actualiza el estado global y provoca que el componente se vuelva a renderizar
							  sin el Pokémon eliminado.
							*/}
							<button 
								className="remove-btn"
								onClick={() => eliminarPokemon(pokemon.id)}
							>
								Eliminar de Lista
							</button>
						</div>
					))}
				</div>
			)}
		</div>
	);
};
