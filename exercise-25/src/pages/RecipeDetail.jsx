
import { Link, useParams } from "react-router-dom";
import { recipes } from "../data/recipes";

function RecipeDetail() {

  const { id } = useParams();

  const recipe = recipes.find(
    (item) => item.id === Number(id)
  );

  if (!recipe) {
    return (
      <div className="max-w-6xl mx-auto px-5 py-10">
        <h1 className="text-2xl font-bold">
          Recipe not found!
        </h1>
        <Link to="/recipes" className="text-pink-600 underline">
          Back to Recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">

      <div className="bg-white p-8 rounded-xl shadow-md">

        <Link
          to="/recipes"
          className="text-pink-600 text-lg hover:underline"
        >
          ← Back to Recipes
        </Link>

        <h1 className="text-3xl font-bold mt-7 mb-8">
          {recipe.title}
        </h1>

        <p className="text-gray-600 mb-8">
          {recipe.description}
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          <div>
            <h2 className="text-2xl font-bold mb-5">
              Ingredients
            </h2>

            <ul className="list-disc pl-6 space-y-4">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-5">
              Instructions
            </h2>

            <ol className="list-decimal pl-6 space-y-4">
              {recipe.instructions.map((step, index) => (
                <li key={index}>
                  {step}
                </li>
              ))}
            </ol>
          </div>

        </div>

      </div>

    </div>
  );
}

export default RecipeDetail;
