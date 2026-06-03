import { createContext, useState, useEffect, useContext } from 'react';
import { type User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';

// Tipo de dato para una Receta
export interface Recipe {
	id: string;
	title: string;
	category: string;
	description: string;
	created_at: string;
	user_id: string;
}

// Estructura del Contexto
interface AuthContextType {
	usuario: User | null;
	cargandoAuth: boolean;
	favoritas: Recipe[];
	agregarFavorita: (receta: Recipe) => void;
	eliminarFavorita: (id: string) => void;
}

// Creación del Contexto
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Proveedor del Contexto
export const AuthProvider = ({ children }: { children: any }) => {
	const [usuario, setUsuario] = useState<User | null>(null);
	const [cargandoAuth, setCargandoAuth] = useState(true);
	
	// Estado local para recetas favoritas
	const [favoritas, setFavoritas] = useState<Recipe[]>([]);

	// Efecto para escuchar cambios en la autenticación de Firebase
	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
			setUsuario(currentUser);
			setCargandoAuth(false); // Ya sabemos si hay o no usuario
		});

		// Limpiar la suscripción al desmontar
		return () => unsubscribe();
	}, []);

	// Función para agregar una receta a favoritas (estado global local)
	const agregarFavorita = (receta: Recipe) => {
		setFavoritas((prev) => {
			if (prev.some((r) => r.id === receta.id)) {
				alert('La receta ya está en favoritos');
				return prev;
			}
			return [...prev, receta];
		});
	};

	// Función para eliminar de favoritas
	const eliminarFavorita = (id: string) => {
		setFavoritas((prev) => prev.filter((r) => r.id !== id));
	};

	const value: AuthContextType = {
		usuario,
		cargandoAuth,
		favoritas,
		agregarFavorita,
		eliminarFavorita,
	};

	return (
		<AuthContext.Provider value={value}>
			{/* No renderizamos los hijos hasta que sepamos el estado de autenticación para evitar parpadeos */}
			{!cargandoAuth && children}
		</AuthContext.Provider>
	);
};

// Hook personalizado para usar el contexto (opcional pero buena práctica)
export const useAuth = () => {
	const context = useContext(AuthContext);
	if (context === undefined) {
		throw new Error('useAuth debe usarse dentro de un AuthProvider');
	}
	return context;
};
