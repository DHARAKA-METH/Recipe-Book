import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/AddRecipeForm.css";
import { postNewRecipe } from "../utils/api";

const AddRecipeForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: [""],
    instructions: [""],
    cookingTime: "",
    imageUrl: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (index, value, field) => {
    const updated = [...formData[field]];
    updated[index] = value;
    setFormData({ ...formData, [field]: updated });
  };

  const addItem = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  const removeItem = (index, field) => {
    const updated = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      formData.ingredients.some((i) => !i.trim()) ||
      formData.instructions.some((i) => !i.trim()) ||
      !formData.cookingTime
    ) {
      alert("Please fill in all required fields.");
      return;
    }
    try {
      const newRecipe = await postNewRecipe(formData);
      console.log(newRecipe);

      alert("Recipe added successfully!");
      navigate("/");
    } catch (err) {
      alert("Error adding recipe: " + err.message);
    }
  };

  return (
    <div className="container">
      <h1 className="title">Add New Recipe</h1>

      <form onSubmit={handleSubmit} className="form">
        {/* Title */}
        <div className="form-group">
          <label className="label">
            Recipe Title <span className="required">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="input"
            placeholder="e.g. Spicy Thai Basil Chicken"
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="label">Description (optional)</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            className="textarea"
            placeholder="A short description of your delicious recipe..."
          />
        </div>

        {/* Image URL */}
        <div className="form-group">
          <label className="label">Image URL (optional)</label>
          <input
            type="url"
            name="imageUrl"
            value={formData.imageUrl}
            onChange={handleChange}
            className="input"
            placeholder="https://example.com/delicious-food.jpg"
          />
          {formData.imageUrl && (
            <img
              src={formData.imageUrl}
              alt="Preview"
              className="image-preview"
              onError={(e) => (e.target.style.display = "none")}
            />
          )}
        </div>

        {/* Cooking Time */}
        <div className="form-group">
          <label className="label">
            Cooking Time <span className="required">*</span>
          </label>
          <input
            type="text"
            name="cookingTime"
            value={formData.cookingTime}
            onChange={handleChange}
            required
            className="input"
            placeholder="e.g. 30 minutes"
          />
        </div>

        {/* Ingredients */}
        <div className="form-group">
          <label className="label">
            Ingredients <span className="required">*</span>
          </label>

          {formData.ingredients.map((ingredient, index) => (
            <div key={index} className="array-item">
              <input
                type="text"
                value={ingredient}
                onChange={(e) =>
                  handleArrayChange(index, e.target.value, "ingredients")
                }
                required
                className="input"
                placeholder={`Ingredient ${index + 1}`}
              />
              {formData.ingredients.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(index, "ingredients")}
                  className="btn btn-remove"
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() => addItem("ingredients")}
            className="btn btn-add"
          >
            + Add Ingredient
          </button>
        </div>

        {/* Instructions */}
        <div className="form-group">
          <label className="label">
            Instructions <span className="required">*</span>
          </label>

          {formData.instructions.map((step, index) => (
            <div key={index} className="array-item instruction-item">
              <span className="step-number">{index + 1}.</span>
              <textarea
                value={step}
                onChange={(e) =>
                  handleArrayChange(index, e.target.value, "instructions")
                }
                required
                rows="3"
                className="textarea"
                placeholder={`Step ${index + 1}...`}
              />
              {formData.instructions.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeItem(index, "instructions")}
                  className="btn btn-remove"
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            type="button"
            onClick={() => addItem("instructions")}
            className="btn btn-add"
          >
            + Add Step
          </button>
        </div>

        {/* Buttons */}
        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            Save Recipe
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddRecipeForm;
