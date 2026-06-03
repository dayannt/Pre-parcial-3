import { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../config/firebase';
import { signOut } from 'firebase/auth';
import { supabase } from '../config/supabase';
import { AuthContext, type Recipe } from '../context/AuthContext';
import { RecipeForm } from '../components/RecipeForm';
import { RecipeCard } from '../components/RecipeCard';

export const Dashboard = () => {
	const contexto = useContext(AuthContext);
	const navigate = useNavigate();
	
	const [recetas, setRecetas] = useState<Recipe[]>([]);
	const [cargandoRecetas, setCargandoRecetas] = useState(true);

	// Extraer del contexto de forma segura
	const usuario = contexto?.usuario;
	const favoritas = contexto?.favoritas || [];
	const agregarFavorita = contexto?.agregarFavorita || (() => {});
	const eliminarFavorita = contexto?.eliminarFavorita || (() => {});

	// Redirigir si no hay usuario (protección de ruta)
	useEffect(() => {
		if (!contexto?.cargandoAuth && !usuario) {
			navigate('/login');
		}
	}, [usuario, contexto?.cargandoAuth, navigate]);

	// Obtener recetas desde Supabase
	useEffect(() => {
		const fetchRecetas = async () => {
			if (!usuario) return;
			
			try {
				const { data, error } = await supabase
					.from('recipes')
					.select('*')
					.eq('user_id', usuario.uid); // Trae solo las del usuario actual

				if (error) throw error;
				
				setRecetas((data as Recipe[]) || []);
			} catch (error) {
				console.error('Error fetching recipes:', error);
			} finally {
				setCargandoRecetas(false);
			}
		};

		fetchRecetas();
	}, [usuario]);

	// Función para cerrar sesión
	const handleLogout = async () => {
		try {
			await signOut(auth);
			navigate('/login');
		} catch (error) {
			console.error('Error al cerrar sesión', error);
		}
	};

	// Callback cuando se crea una nueva receta
	const handleRecipeAdded = (nuevaReceta: Recipe) => {
		setRecetas((prev) => [nuevaReceta, ...prev]);
	};

	// Eliminar receta
	const handleDelete = async (id: string) => {
		try {
			const { error } = await supabase
				.from('recipes')
				.delete()
				.eq('id', id);

			if (error) throw error;

			// Actualizar UI y quitar de favoritas si estaba
			setRecetas((prev) => prev.filter((r) => r.id !== id));
			eliminarFavorita(id);
		} catch (error) {
			console.error('Error eliminando receta:', error);
			alert('No se pudo eliminar la receta');
		}
	};

	// Alternar favorito
	const handleToggleFavorite = (receta: Recipe, isFavorite: boolean) => {
		if (isFavorite) {
			eliminarFavorita(receta.id);
		} else {
			agregarFavorita(receta);
		}
	};

	if (!usuario) return null; // No renderizar nada si va a redirigir

	return (
		<div className="dashboard-container">
			<header className="dashboard-header">
				<h2>Gestor de Recetas</h2>
				<div className="user-info">
					<span>{usuario.email}</span>
					<button onClick={handleLogout} className="btn-logout">Cerrar Sesión</button>
				</div>
			</header>

			{/* Resumen del estado global y base de datos */}
			<div className="summary-panel">
				<div className="summary-box">
					<h3>Mis Recetas</h3>
					<span className="summary-number">{recetas.length}</span>
				</div>
				<div className="summary-box">
					<h3>Favoritas</h3>
					<span className="summary-number">{favoritas.length}</span>
				</div>
			</div>

			<div className="dashboard-grid">
				{/* Columna Izquierda: Formulario */}
				<div className="col-form">
					<RecipeForm userId={usuario.uid} onRecipeAdded={handleRecipeAdded} />
				</div>

				{/* Columna Derecha: Lista de recetas */}
				<div className="col-recipes">
					<h3>Mis Recetas Guardadas</h3>
					{cargandoRecetas ? (
						<p>Cargando recetas...</p>
					) : recetas.length === 0 ? (
						<p>No tienes recetas aún. ¡Crea una nueva!</p>
					) : (
						<div className="recipes-list">
							{recetas.map((receta) => {
								const isFavorite = favoritas.some((f) => f.id === receta.id);
								return (
									<RecipeCard 
										key={receta.id} 
										recipe={receta} 
										onDelete={handleDelete}
										onToggleFavorite={handleToggleFavorite}
										isFavorite={isFavorite}
									/>
								);
							})}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};
