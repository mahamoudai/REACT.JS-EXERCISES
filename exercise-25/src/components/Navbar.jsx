
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-5 py-5 flex justify-between items-center">

        <NavLink
          to="/"
          className="text-2xl font-bold text-pink-600"
        >
          Recipe Book
        </NavLink>

        <div className="flex gap-6 text-gray-600 font-medium">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-pink-600 font-bold" : "hover:text-pink-600"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/recipes"
            className={({ isActive }) =>
              isActive ? "text-pink-600 font-bold" : "hover:text-pink-600"
            }
          >
            Recipes
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) =>
              isActive ? "text-pink-600 font-bold" : "hover:text-pink-600"
            }
          >
            Categories
          </NavLink>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
