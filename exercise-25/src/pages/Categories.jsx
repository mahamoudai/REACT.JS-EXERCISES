
import { Link } from "react-router-dom";
import { categories } from "../data/recipes";

function Categories() {
  return (
    <div>

      <h2 className="text-2xl font-bold mb-6">
        Explore Categories
      </h2>

      <div className="grid sm:grid-cols-2 gap-5">

        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/categories/${category.id}`}
            className="border border-gray-200 p-6 rounded-lg hover:border-pink-500 hover:shadow-md transition"
          >

            <h3 className="text-xl font-bold text-pink-600 mb-3">
              {category.name}
            </h3>

            <p className="text-gray-600 mb-4">
              {category.description}
            </p>

            <span className="text-pink-600 font-semibold">
              Explore →
            </span>

          </Link>
        ))}

      </div>

    </div>
  );
}

export default Categories;
