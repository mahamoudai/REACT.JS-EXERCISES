
import { NavLink, Outlet } from "react-router-dom";
import { categories } from "../data/recipes";

function CategoriesLayout() {
  return (
    <div className="max-w-6xl mx-auto px-5 py-10">

      <h1 className="text-3xl font-bold mb-8">
        Recipe Categories
      </h1>

      <div className="grid md:grid-cols-[220px_1fr] gap-8">

        <aside className="bg-white p-5 rounded-xl shadow-md h-fit">

          <h2 className="text-xl font-bold mb-5">
            Categories
          </h2>

          <NavLink
            to="/categories"
            end
            className={({ isActive }) =>
              `block p-3 rounded-md mb-2 ${
                isActive
                  ? "bg-pink-100 text-pink-700 font-bold"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            All Categories
          </NavLink>

          {categories.map((category) => (
            <NavLink
              key={category.id}
              to={`/categories/${category.id}`}
              className={({ isActive }) =>
                `block p-3 rounded-md mb-2 ${
                  isActive
                    ? "bg-pink-100 text-pink-700 font-bold"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              {category.name}
            </NavLink>
          ))}

        </aside>

        <main className="bg-white p-6 rounded-xl shadow-md">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default CategoriesLayout;
