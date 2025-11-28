import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, User, Clock, Users } from "lucide-react";

const RecipeItemWithStats = ({ item }) => {
  // Mock data for demo - in real app, get from API if available
  const cookingTime = Math.floor(Math.random() * 45) + 15; // 15-60 mins
  const servings = Math.floor(Math.random() * 4) + 2; // 2-6 servings

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-100 dark:hover:shadow-orange-950">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-orange-100 to-orange-50 dark:from-gray-800 dark:to-gray-850">
        <img
          src={item?.image_url}
          alt={item?.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Stats Badges on Image */}
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg text-xs font-medium">
            <Clock className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-gray-700 dark:text-gray-300">
              {cookingTime} min
            </span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg text-xs font-medium">
            <Users className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-gray-700 dark:text-gray-300">
              {servings} servings
            </span>
          </div>
        </div>

        {/* Floating Publisher Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm shadow-lg">
          <User className="w-3.5 h-3.5 text-orange-500" />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            {item?.publisher}
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-col gap-4 p-6">
        {/* Title */}
        <h3 className="font-bold text-xl leading-tight text-gray-900 dark:text-white line-clamp-2 min-h-[3.5rem] group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors duration-200">
          {item?.title}
        </h3>

        {/* Decorative Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent"></div>

        {/* CTA Button */}
        <Link
          to={`/recipe-list/${item?.id}`}
          className="flex items-center justify-between gap-3 px-5 py-3 rounded-xl font-medium text-sm
                   bg-gray-900 dark:bg-white text-white dark:text-gray-900
                   hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white
                   transition-all duration-300 group/button shadow-md hover:shadow-lg"
        >
          <span className="tracking-wide">View Recipe</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/button:translate-x-1" />
        </Link>
      </div>

      {/* Accent Border - appears on hover */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-orange-400 dark:group-hover:border-orange-500 transition-colors duration-300 pointer-events-none"></div>
    </div>
  );
};

export default RecipeItemWithStats;
