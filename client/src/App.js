import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import RecipeDetail from "./pages/RecipeDetail";
import AddRecipeForm from "./pages/AddNewRecipe";
import EditRecipeForm from "./pages/EditRecipe";

function App() {
  return <div>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/recipe/:id" element={<RecipeDetail />} />
      <Route path="/add-recipe" element={<AddRecipeForm />} />
      <Route path="/edit/:id" element={<EditRecipeForm />} />
    </Routes>
  </div>;
}

export default App;
