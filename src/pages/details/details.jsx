import React, { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { GlobalContext } from "../../context/context";
import { Heart, User, ChefHat, ArrowLeft, Check } from "lucide-react";

const Details = () => {
  const { id } = useParams();
  const { recipeDetails, setRecipeDetails, addFavourite, favouritesList } =
    useContext(GlobalContext);

  const [checkedIngredients, setCheckedIngredients] = useState([]);

  useEffect(() => {
    const getRecipeDetails = async () => {
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes/${id}`
      );
      const data = await response.json();

      if (data?.data) {
        setRecipeDetails(data?.data);
        // Reset checklist when recipe changes
        setCheckedIngredients([]);
      }
    };

    getRecipeDetails();
  }, [id]);

  const isFavourite =
    favouritesList &&
    favouritesList.length > 0 &&
    favouritesList.findIndex(
      (item) => item.id === recipeDetails?.recipe?.id
    ) !== -1;

  const toggleIngredient = (index) => {
    setCheckedIngredients((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const completionPercentage = recipeDetails?.recipe?.ingredients
    ? Math.round(
        (checkedIngredients.length / recipeDetails.recipe.ingredients.length) *
          100
      )
    : 0;

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-xl
                   text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400
                   hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        <span className="font-medium">Back to recipes</span>
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Image Section */}
        <div className="space-y-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-100 to-orange-50 dark:from-gray-800 dark:to-gray-850 shadow-2xl">
            <img
              src={recipeDetails?.recipe?.image_url}
              alt={recipeDetails?.recipe?.title}
              className="w-full h-[400px] lg:h-[500px] object-cover transition-transform duration-500 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-6">
          {/* Publisher Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400">
            <User className="w-4 h-4" />
            <span className="text-sm font-semibold">
              {recipeDetails?.recipe?.publisher}
            </span>
          </div>

          {/* Title & Favorite */}
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
              {recipeDetails?.recipe?.title}
            </h1>

            <button
              onClick={() => addFavourite(recipeDetails?.recipe)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 shadow-lg hover:shadow-xl ${
                isFavourite
                  ? "bg-orange-500 text-white hover:bg-orange-600"
                  : "bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white"
              }`}
            >
              <Heart
                className={`w-5 h-5 transition-all duration-300 ${
                  isFavourite ? "fill-current" : ""
                }`}
              />
              <span>
                {isFavourite ? "Remove from Favourites" : "Add to Favourites"}
              </span>
            </button>
          </div>

          {/* Decorative Divider */}
          <div className="flex items-center gap-4 py-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>
            <ChefHat className="w-5 h-5 text-orange-500" />
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-700 to-transparent"></div>
          </div>

          {/* Ingredients Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                Ingredients
                <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                  ({recipeDetails?.recipe?.ingredients?.length} items)
                </span>
              </h2>

              {/* Progress Indicator */}
              {checkedIngredients.length > 0 && (
                <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-100 dark:bg-orange-950 rounded-full">
                  <span className="text-sm font-semibold text-orange-700 dark:text-orange-400">
                    {completionPercentage}%
                  </span>
                </div>
              )}
            </div>

            {/* Progress Bar */}
            {recipeDetails?.recipe?.ingredients && (
              <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-400 to-orange-500 transition-all duration-500"
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
            )}

            <div className="grid gap-3">
              {recipeDetails?.recipe?.ingredients?.map((ingredient, index) => {
                const isChecked = checkedIngredients.includes(index);

                return (
                  <button
                    key={index}
                    onClick={() => toggleIngredient(index)}
                    className={`group flex items-start gap-4 p-4 rounded-2xl border-2 transition-all duration-200 text-left ${
                      isChecked
                        ? "bg-orange-50 dark:bg-orange-950 border-orange-200 dark:border-orange-900"
                        : "bg-gray-50 dark:bg-gray-800 border-transparent hover:border-orange-200 dark:hover:border-orange-900 hover:bg-orange-50 dark:hover:bg-orange-950"
                    }`}
                  >
                    {/* Checkbox */}
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200 ${
                        isChecked
                          ? "bg-orange-500 border-orange-500"
                          : "border-gray-300 dark:border-gray-600 group-hover:border-orange-400"
                      }`}
                    >
                      {isChecked && <Check className="w-4 h-4 text-white" />}
                    </div>

                    {/* Ingredient Info */}
                    <div
                      className={`flex-1 space-y-1 transition-opacity ${
                        isChecked ? "opacity-60" : ""
                      }`}
                    >
                      {ingredient.quantity === null &&
                      ingredient.unit === "" ? (
                        <p
                          className={`text-base font-semibold text-gray-900 dark:text-white ${
                            isChecked ? "line-through" : ""
                          }`}
                        >
                          {ingredient.description}
                        </p>
                      ) : (
                        <>
                          <p className="text-sm font-bold text-orange-600 dark:text-orange-400">
                            {ingredient.quantity} {ingredient.unit}
                          </p>
                          <p
                            className={`text-base font-medium text-gray-700 dark:text-gray-300 ${
                              isChecked ? "line-through" : ""
                            }`}
                          >
                            {ingredient.description}
                          </p>
                        </>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
