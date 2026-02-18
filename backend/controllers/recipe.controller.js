import Recipe from "../models/recipe.model.js";

// CREATE a new recipe
export const createRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, instructions, cookingTime,imageUrl } =
      req.body;
    if (!title || !ingredients || !instructions || !cookingTime) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const recipe = await Recipe.create({
      title,
      description,
      ingredients,
      instructions,
      cookingTime,
      imageUrl
    });
    return res.status(201).json({
      success: true,
      message: "Recipe created successfully",
      data: recipe,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// GET all recipes
export const getAllRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      message: "Recipes fetched successfully",
      data: recipes,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET a single recipe by ID
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    res.status(200).json({
      success: true,
      message: "Recipe fetched successfully",
      data: recipe,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE a recipe
export const updateRecipe = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "Recipe id is required" });
    }
    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });

    const allowedUpdates = [
      "description",
      "ingredients",
      "instructions",
      "cookingTime",
      "imageUrl",
    ];
    const updates = {};
    for (const key of allowedUpdates) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ message: "No valid fields provided for update" });
    }

    const updatedRecipe = await Recipe.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Recipe updated successfully",
      data: updatedRecipe,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE a recipe
export const deleteRecipe = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: "Recipe id is required" });
    }
    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ message: "Recipe not found" });
    await Recipe.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      message: "Recipe deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const searchRecipes = async (req, res) => {
  try {
    const { search } = req.query;
    let filter = {};

    if (search) {
      filter = {
        $or: [
          { title: { $regex: search, $options: "i" } },
          { ingredients: { $regex: search, $options: "i" } },
        ],
      };
    }

    const recipes = await Recipe.find(filter).sort({ createdAt: -1 });
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
