import { Link } from 'react-router-dom';

// Propiedades que recibe el componente TarjetaPokemon
// `name`: nombre del Pokémon (string)
interface PokemonProps {
	name: string;
	url?: string;
}

// Componente reutilizable para mostrar un Pokémon en la lista
// - Muestra una imagen (si está disponible), el nombre y un enlace a la página de detalles
// - Si la imagen falla en cargarse, muestra un placeholder
export const TarjetaPokemon = ({ name }: PokemonProps) => {
	// Generamos una URL de imagen basada en el nombre como opción rápida
	// (si prefieres precisión, se puede hacer una petición a la API por cada Pokémon)
	const imageUrl = `https://img.pokemondb.net/sprites/home/normal/${name}.png`;

	return (
		<div className="pokemon-card">
			{/* Imagen del Pokémon. onError usa un placeholder si la imagen no existe */}
			<img
				src={imageUrl}
				alt={name}
				className="pokemon-image"
				onError={(e) => {
					// Fallback si la imagen no carga
					(e.target as HTMLImageElement).src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png';
				}}
			/>
			{/* Nombre del Pokémon */}
			<h3>{name}</h3>
			{/* Enlace a la vista de detalles del Pokémon */}
			<Link to={`/pokemon/${name}`}>
				<button>Ver Detalles</button>
			</Link>
		</div>
	);
};
