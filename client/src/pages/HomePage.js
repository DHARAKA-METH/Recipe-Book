import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard.jsx";
import "../css/Home.css";
import { fetchAllRecipes } from "../utils/api.js";
import { useNavigate } from "react-router-dom";




const HomePage = () => {
  const navigate = useNavigate();
  const [dummyRecipes, setRecipes] = useState([]);

  useEffect(() => {
    const getRecipes = async () => {
      try {
        const data = await fetchAllRecipes();
        setRecipes(data.data);
      } catch (error) {
        console.error(error);
        alert("Error fetching recipes: " + error.message);
      }
    };

    getRecipes();
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <h2>Welcome to Recipe Book</h2>
        <p>Discover and share delicious recipes from around the world!</p>
        <button
          className="add-recipe-btn"
          onClick={() => navigate("/add-recipe")}
        >
          Add Recipe
        </button>
      </section>

      <section className="recipes-grid">
        <h2>Featured Recipes</h2>

        <div className="grid">
          {dummyRecipes.map((recipe) => (
            <div key={recipe._id}>
              <RecipeCard recipe={recipe} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
