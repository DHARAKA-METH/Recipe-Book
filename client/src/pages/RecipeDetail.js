import { useLocation } from "react-router-dom";
import { deleteRecipe } from "../utils/api";
import { useNavigate } from "react-router-dom";
const RecipeDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { recipe } = location.state;
  const displayedRecipe = recipe;

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;

    try {
      await deleteRecipe(id);
      alert("Recipe deleted successfully!");
      navigate("/");
    } catch (err) {
      alert("Error deleting recipe: " + err.message);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto p-8 bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] mb-12">
        <img
          src={displayedRecipe.imageUrl}
          alt={displayedRecipe.title}
          className="w-full h-[500px] object-cover"
        />

        {/* Header Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white p-12 pb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            {displayedRecipe.title}
          </h1>
          {displayedRecipe.description && (
            <p className="text-lg md:text-xl opacity-95 max-w-3xl mb-6">
              {displayedRecipe.description}
            </p>
          )}

          <div className="mb-6">
            <span className="bg-[#e76f51] px-6 py-2 rounded-full font-semibold text-lg">
              ⏱ {displayedRecipe.cookingTime}
            </span>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <button onClick={()=>navigate(`/edit/${recipe._id}`,{ state: { recipe } })} className="px-6 py-3 rounded-full font-semibold text-lg text-gray-800 bg-white hover:bg-gray-100 transition-transform transform hover:-translate-y-1">
              Edit Recipe
            </button>
            <button className="px-6 py-3 rounded-full font-semibold text-lg bg-red-600 hover:bg-red-700 transition-transform transform hover:-translate-y-1 text-white"
            onClick={() => handleDelete(recipe._id)}
            >
              Delete Recipe
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Ingredients */}
        <div className="bg-white p-10 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.06)]">
          <h2 className="text-2xl font-semibold text-[#264653] mb-6 relative pb-2">
            Ingredients
            <span className="absolute bottom-0 left-0 w-16 h-1 rounded bg-[#e76f51]"></span>
          </h2>
          <ul className="list-none space-y-2 text-lg">
            {displayedRecipe.ingredients.map((ingredient, index) => (
              <li key={index} className="flex items-center">
                <span className="text-[#e76f51] font-bold mr-3">✓</span>
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="bg-white p-10 rounded-2xl shadow-[0_8px_25px_rgba(0,0,0,0.06)]">
          <h2 className="text-2xl font-semibold text-[#264653] mb-6 relative pb-2">
            Instructions
            <span className="absolute bottom-0 left-0 w-16 h-1 rounded bg-[#e76f51]"></span>
          </h2>
          <ol className="list-decimal list-inside space-y-4 text-lg">
            {displayedRecipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
