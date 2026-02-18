import { API_BASE_URL } from "../config/env.js";
console.log(API_BASE_URL);


// Function to post a new recipe
export const postNewRecipe = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/recipes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to add recipe");
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error in postNewRecipe:", err);
    throw err;
  }
};

//  fetch all recipes
export const fetchAllRecipes = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/recipes`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to fetch recipes");
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error in fetchAllRecipes:", err);
    throw err;
  }
};

// Delete a recipe by ID
export const deleteRecipe = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/recipes/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to delete recipe");
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error in deleteRecipe:", err);
    throw err;
  }
};

// Update an existing recipe
export const updateRecipe = async (id, formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/recipes/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to update recipe");
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Error in updateRecipe:", err);
    throw err;
  }
};
