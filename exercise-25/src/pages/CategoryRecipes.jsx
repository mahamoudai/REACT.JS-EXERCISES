
import { useParams, Link } from "react-router-dom";
import { recipes, categories } from "../data/recipes";
import RecipeCard from "../components/RecipeCard";

function CategoryRecipes() {

  const { categoryId } = useParams();

  const category = categories.find(
    (item) => item.id === categoryId
  );

  if (!category) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-3">
          Category not found!
        </h2>
        <Link to="/categories" className="text-pink-600 underline">
          Back to Categories
        </Link>
      </div>
    );
  }

  const filteredRecipes = recipes.filter(
    (recipe) => recipe.category === categoryId
  );

  return (
    <div>

      <h2 className="text-2xl font-bold mb-3">
        {category.name}
      </h2>

      <p className="text-gray-600 mb-6">
        {category.description}
      </p>

      {filteredRecipes.length > 0 ? (

        <div className="grid lg:grid-cols-2 gap-6">

          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
            />
          ))}

        </div>

      ) : (

        <p className="text-gray-500">
          No recipes available in this category.
        </p>

      )}

    </div>
  );
}

export default CategoryRecipes;
