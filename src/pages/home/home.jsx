import React, { useContext } from "react";
import { GlobalContext } from "../../context/context";
import RecipeItem from "../../components/recipe-list";
import LoadingSkeletons from "../../components/LoadingSkeleton.jsx";
import NoResults from "../../components/noResults.jsx";
import { ChefHat } from "lucide-react";

const Home = () => {
  const { recipeList, loading, setSearchParam, searchParam } =
    useContext(GlobalContext);

  if (loading) {
    return <LoadingSkeletons count={8} />;
  }

  // No results after search
  if (recipeList && recipeList.length === 0 && searchParam) {
    return (
      <NoResults
        searchTerm={searchParam}
        onReset={(term) => setSearchParam(term || "")}
      />
    );
  }

  return (
    <div className="py-12 container mx-auto px-4">
      {recipeList && recipeList.length > 0 ? (
        <>
          <div className="mb-8 flex items-center gap-3">
            <div className="h-1 w-12 bg-gradient-to-r from-orange-400 to-transparent rounded-full"></div>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Found {recipeList.length}{" "}
              {recipeList.length === 1 ? "recipe" : "recipes"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recipeList.map((item) => (
              <RecipeItem key={item.id} item={item} />
            ))}
          </div>
        </>
      ) : (
        // Empty state (before any search)
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="max-w-md text-center space-y-6">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-orange-100 dark:bg-orange-950 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-orange-400 to-orange-500 p-8 rounded-3xl">
                <ChefHat className="w-16 h-16 text-white" strokeWidth={1.5} />
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Let's Find Your Next Meal
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                Search for your favorite dishes above and discover amazing
                recipes to try
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
