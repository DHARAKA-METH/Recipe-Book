import { Router } from "express";
import {
  createRecipe,
  deleteRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
} from "../controllers/recipe.controller.js";

const recipeRouter = Router();

recipeRouter.post("/", createRecipe); // Create recipe
recipeRouter.get("/", getAllRecipes); // Get all recipes
recipeRouter.get("/:id", getRecipeById); // Get single recipe by ID
recipeRouter.put("/:id", updateRecipe); // Update recipe by ID
recipeRouter.delete("/:id", deleteRecipe); // Delete recipe by ID

export default recipeRouter;
