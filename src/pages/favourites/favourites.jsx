import React, { useContext } from "react";
import RecipeItem from "../../components/recipe-list";
import { GlobalContext } from "../../context/context";
import { Heart, Sparkles } from "lucide-react";

const Favourites = () => {
  const { favouritesList } = useContext(GlobalContext);

  return (
    <div className="py-12 container mx-auto px-4">
      {favouritesList && favouritesList.length > 0 ? (
        <>
          {/* Page Header */}
          <div className="mb-12 space-y-4">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Heart className="w-10 h-10 text-orange-500 fill-current" />
                <Sparkles className="w-4 h-4 text-orange-400 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                  Your Favourites
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  {favouritesList.length} {favouritesList.length === 1 ? 'recipe' : 'recipes'} saved for later
                </p>
              </div>
            </div>
            
            {/* Decorative Line */}
            <div className="h-1 w-24 bg-gradient-to-r from-orange-400 to-transparent rounded-full"></div>
          </div>

          {/* Recipe Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favouritesList.map((item) => (
              <RecipeItem item={item} key={item.id} />
            ))}
          </div>
        </>
      ) : (
        <div className="min-h-[70vh] flex items-center justify-center">
          <div className="max-w-md text-center space-y-6">
            {/* Illustration */}
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 rounded-full blur-3xl opacity-50"></div>
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-10 rounded-3xl">
                <Heart className="w-20 h-20 text-gray-400 dark:text-gray-600" strokeWidth={1.5} />
              </div>
            </div>

            {/* Text */}
            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                No Favourites Yet
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                Start exploring recipes and save your favorites here for quick access
              </p>
            </div>

            {/* Decorative dots */}
            <div className="flex items-center justify-center gap-2 pt-4">
              <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700"></div>
              <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-600"></div>
              <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-700"></div>
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm
                         bg-orange-500 text-white hover:bg-orange-600 
                         transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                <span>Discover Recipes</span>
                <Heart className="w-4 h-4 transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Favourites;