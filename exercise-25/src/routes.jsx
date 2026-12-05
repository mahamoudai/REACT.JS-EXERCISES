
import { createBrowserRouter, Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import Categories from "./pages/Categories";
import CategoryRecipes from "./pages/CategoryRecipes";
import NotFound from "./pages/NotFound";

import CategoriesLayout from "./layouts/CategoriesLayout";

function RootLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,

    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "recipes",
        element: <Recipes />,
      },

      {
        path: "recipes/:id",
        element: <RecipeDetail />,
      },

      {
        path: "categories",
        element: <CategoriesLayout />,

        children: [
          {
            index: true,
            element: <Categories />,
          },

          {
            path: ":categoryId",
            element: <CategoryRecipes />,
          },
        ],
      },

      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;
