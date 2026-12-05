
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-12">

      <section className="bg-white rounded-xl shadow-md text-center py-20 px-6">

        <h1 className="text-4xl font-bold mb-5">
          Welcome to Recipe Book
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Discover delicious recipes and explore your favorite food categories.
        </p>

        <Link
          to="/recipes"
          className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition"
        >
          Explore Recipes
        </Link>

      </section>

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        <Link
          to="/recipes"
          className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold text-pink-600 mb-3">
            All Recipes
          </h2>
          <p className="text-gray-600">
            Discover all available recipes.
          </p>
        </Link>

        <Link
          to="/categories"
          className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition"
        >
          <h2 className="text-2xl font-bold text-pink-600 mb-3">
            Categories
          </h2>
          <p className="text-gray-600">
            Explore recipes by category.
          </p>
        </Link>

      </div>

    </div>
  );
}

export default Home;
