import { useNavigate } from "react-router-dom";
import "../css/RecipeCard.css";

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();
  const { _id, title, description, ingredients, cookingTime, imageUrl } =
    recipe;

  const defaultImage = "https://via.placeholder.com/300?text=No+Image";

  const teaserIngredients = ingredients.slice(0, 4);

  return (
    <div className="recipe-card">
      <div className="recipe-image-container">
        <img
          src={imageUrl || defaultImage}
          alt={title}
          className="recipe-image"
        />
      </div>

      <div className="recipe-content">
        <h3 className="recipe-title">{title}</h3>

        {description && <p className="recipe-description">{description}</p>}

        <div className="recipe-meta">
          <span className="cooking-time">⏱ {cookingTime}</span>
        </div>
        <button
          onClick={() => navigate(`/recipe/${_id}`, { state: { recipe } })}
          className="view-recipe-btn bg-blue-600 px-4 py-2 rounded text-white hover:bg-blue-700 transition"
        >
          View Recipe →
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
