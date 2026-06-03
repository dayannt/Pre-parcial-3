/* eslint-disable react-refresh/only-export-components */
import {createContext,useState, type PropsWithChildren,} from 'react';

// Tipo de dato para un Pokémon en la lista de análisis
// Describe la información mínima que guardamos de cada Pokémon
// para mostrarlo y analizarlo en la aplicación.
export interface PokemonAnalisis {
	id: number;
	name: string;
	image: string;
	height: number;
	weight: number;
	types: string[];
}

// Tipo de dato para el valor que proveerá el contexto
// Define qué datos y qué funciones estarán disponibles
// para los componentes que consuman este contexto.
export type AppContextValue = {
	// Lista de Pokémon seleccionados para análisis
	listaAnalisis: PokemonAnalisis[];
	// Función para añadir un Pokémon a la lista
	agregarPokemon: (pokemon: PokemonAnalisis) => void;
	// Función para eliminar un Pokémon de la lista por su id
	eliminarPokemon: (id: number) => void;
};

// Se crea el contexto con un valor indefinido inicialmente
// (los consumidores deben comprobar que el contexto exista)
export const AppContext = createContext<AppContextValue | undefined>(undefined);

// Proveedor del contexto que envolverá la aplicación
// Componente proveedor que guarda el estado global relacionado
// con la lista de Pokémon para análisis y expone funciones
// para añadir y eliminar elementos desde cualquier componente.
export function AppContextProvider({ children }: PropsWithChildren) {
	// Estado global para guardar los Pokémon seleccionados
	const [listaAnalisis, setListaAnalisis] = useState<PokemonAnalisis[]>([]);

	// Función para agregar un Pokémon a la lista de análisis
	// - No permite duplicados (por `id`).
	// - Límite de 4 Pokémon en la lista.
	// - Muestra una alerta si no se puede agregar.
	const agregarPokemon = (pokemon: PokemonAnalisis) => {
		setListaAnalisis((estadoActual) => {
			// Regla: no se puede agregar el mismo Pokémon dos veces
			const yaExiste = estadoActual.find((p) => p.id === pokemon.id);
			if (yaExiste) {
				alert('Este Pokémon ya está en la lista de análisis.');
				return estadoActual;
			}
			
			// Regla: la lista puede tener máximo 4 Pokémon
			if (estadoActual.length >= 4) {
				alert('La lista de análisis no puede tener más de 4 Pokémon.');
				return estadoActual;
			}

			// Se agrega el nuevo Pokémon al estado
			return [...estadoActual, pokemon];
		});
	};

	// Función para eliminar un Pokémon de la lista por su id
	// Recibe el `id` y filtra la lista dejando sólo los distintos.
	const eliminarPokemon = (id: number) => {
		setListaAnalisis((estadoActual) =>
			estadoActual.filter((pokemon) => pokemon.id !== id)
		);
	};

	// Valor que se provee a los componentes hijos
	const valorContexto: AppContextValue = {
		listaAnalisis,
		agregarPokemon,
		eliminarPokemon,
	};

	return (
		<AppContext.Provider value={valorContexto}>
			{children}
		</AppContext.Provider>
	);
}
