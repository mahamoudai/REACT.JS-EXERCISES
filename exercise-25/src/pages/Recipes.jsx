
import { recipes } from "../data/recipes";
import RecipeCard from "../components/RecipeCard";

function Recipes() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-10">

      <h1 className="text-3xl font-bold mb-8">
        All Recipes
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
          />
        ))}

      </div>

    </div>
  );
}

export default Recipes;
