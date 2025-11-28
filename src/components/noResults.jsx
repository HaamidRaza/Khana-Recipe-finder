import React from "react";
import { SearchX, RefreshCw } from "lucide-react";

const NoResults = ({ searchTerm, onReset }) => {
  const suggestions = ["pasta", "chicken", "salad", "dessert", "soup", "pizza"];

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-12">
      <div className="max-w-lg text-center space-y-6">
        {/* Icon */}
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-orange-200 dark:bg-orange-900 rounded-full blur-2xl opacity-30"></div>
          <div className="relative bg-gradient-to-br from-orange-100 to-orange-50 dark:from-gray-800 dark:to-gray-900 p-10 rounded-3xl">
            <SearchX className="w-20 h-20 text-orange-500" strokeWidth={1.5} />
          </div>
        </div>

        {/* Text */}
        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            No Recipes Found
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
            We couldn't find any recipes matching{" "}
            <span className="font-semibold text-orange-500">
              "{searchTerm}"
            </span>
          </p>
        </div>

        {/* Tips */}
        <div className="bg-orange-50 dark:bg-orange-950 border-2 border-orange-200 dark:border-orange-900 rounded-2xl p-6 space-y-3">
          <p className="font-semibold text-gray-900 dark:text-white text-sm">
            Try these tips:
          </p>
          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-2 text-left">
            <li className="flex items-start gap-2">
              <span className="text-orange-500 mt-0.5">•</span>
              <span>Check your spelling or try different keywords</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 mt-0.5">•</span>
              <span>
                Use more general terms (e.g., "pasta" instead of "spaghetti
                carbonara")
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 mt-0.5">•</span>
              <span>Try one of the popular searches below</span>
            </li>
          </ul>
        </div>

        {/* Suggestion Pills */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            Popular searches:
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onReset(suggestion)}
                className="px-4 py-2 bg-white dark:bg-gray-800 hover:bg-orange-500 hover:text-white border-2 border-gray-200 dark:border-gray-700 hover:border-orange-500 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium transition-all duration-200"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        {/* Reset Button */}
        <button
          onClick={() => onReset("")}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl group"
        >
          <RefreshCw className="w-4 h-4 transition-transform group-hover:rotate-180 duration-500" />
          <span>Clear Search</span>
        </button>
      </div>
    </div>
  );
};

export default NoResults;
