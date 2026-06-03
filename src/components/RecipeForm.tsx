import { useState } from 'react';
import { supabase } from '../config/supabase';
import type { Recipe } from '../context/AuthContext';

interface Props {
	userId: string;
	onRecipeAdded: (receta: Recipe) => void;
}

export const RecipeForm = ({ userId, onRecipeAdded }: Props) => {
	const [title, setTitle] = useState('');
	const [category, setCategory] = useState('');
	const [description, setDescription] = useState('');
	const [cargando, setCargando] = useState(false);
	const [error, setError] = useState<string | null>(null);

	// Maneja el envío del formulario
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setCargando(true);
		setError(null);

		try {
			// Insertamos los datos en la tabla 'recipes' de Supabase
			const { data, error: errorSupabase } = await supabase
				.from('recipes')
				.insert([
					{
						title,
						category,
						description,
						user_id: userId,
						// Supabase genera el id y created_at automáticamente si está configurado en DB,
						// pero como el esquema lo exige y no tenemos backend real, lo retornamos.
					},
				])
				.select();

			if (errorSupabase) {
				throw errorSupabase;
			}

			if (data && data.length > 0) {
				onRecipeAdded(data[0] as Recipe);
				// Limpiar formulario
				setTitle('');
				setCategory('');
				setDescription('');
			}
		} catch (err: any) {
			setError(err.message || 'Error al guardar la receta');
		} finally {
			setCargando(false);
		}
	};

	return (
		<div className="card" style={{ marginBottom: '2rem' }}>
			<h3>Crear Nueva Receta</h3>
			{error && <p className="error-message">{error}</p>}
			
			<form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
				<input
					type="text"
					placeholder="Título de la receta"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					required
					className="form-input"
				/>
				
				<input
					type="text"
					placeholder="Categoría (ej. Postres, Carnes)"
					value={category}
					onChange={(e) => setCategory(e.target.value)}
					required
					className="form-input"
				/>

				<textarea
					placeholder="Descripción o instrucciones"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					required
					className="form-input"
					rows={4}
				/>

				<button type="submit" disabled={cargando}>
					{cargando ? 'Guardando...' : 'Guardar Receta'}
				</button>
			</form>
		</div>
	);
};
