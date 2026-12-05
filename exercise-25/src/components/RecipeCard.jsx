
import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <div className="bg-white p-7 rounded-xl shadow-md hover:shadow-lg transition">

      <h2 className="text-xl font-bold mb-3">
        {recipe.title}
      </h2>

      <p className="text-gray-600 mb-5 leading-relaxed">
        {recipe.description}
      </p>

      <span className="inline-block bg-pink-100 text-pink-800 px-3 py-2 rounded-md text-sm mb-4">
        {recipe.category}
      </span>

      <div>
        <Link
          to={`/recipes/${recipe.id}`}
          className="text-pink-600 font-semibold hover:underline"
        >
          View Recipe →
        </Link>
      </div>

    </div>
  );
}

export default RecipeCard;
