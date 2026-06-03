import type { Recipe } from '../context/AuthContext';

interface Props {
	recipe: Recipe;
	onDelete: (id: string) => void;
	onToggleFavorite: (recipe: Recipe, isFavorite: boolean) => void;
	isFavorite: boolean;
}

export const RecipeCard = ({ recipe, onDelete, onToggleFavorite, isFavorite }: Props) => {
	return (
		<div className="card recipe-card">
			<h4>{recipe.title}</h4>
			<span className="badge">{recipe.category}</span>
			<p className="recipe-desc">{recipe.description}</p>
			
			<div className="card-actions">
				<button 
					onClick={() => onToggleFavorite(recipe, isFavorite)}
					className={isFavorite ? 'btn-fav active' : 'btn-fav'}
				>
					{isFavorite ? 'Quitar de Favoritos' : '⭐ Añadir a Favoritos'}
				</button>
				
				<button 
					onClick={() => onDelete(recipe.id)}
					className="btn-delete"
				>
					Eliminar
				</button>
			</div>
		</div>
	);
};
