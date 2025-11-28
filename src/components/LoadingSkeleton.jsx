import React from "react";

const RecipeSkeleton = () => {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900 animate-pulse">
      {/* Image Skeleton */}
      <div className="h-56 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-800 dark:to-gray-700"></div>

      {/* Content Skeleton */}
      <div className="flex flex-col gap-4 p-6">
        {/* Publisher Badge */}
        <div className="w-32 h-6 bg-gray-200 dark:bg-gray-800 rounded-full"></div>

        {/* Title Lines */}
        <div className="space-y-2">
          <div className="w-full h-5 bg-gray-200 dark:bg-gray-800 rounded"></div>
          <div className="w-3/4 h-5 bg-gray-200 dark:bg-gray-800 rounded"></div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200 dark:bg-gray-800"></div>

        {/* Button Skeleton */}
        <div className="w-full h-11 bg-gray-200 dark:bg-gray-800 rounded-xl"></div>
      </div>
    </div>
  );
};

const LoadingSkeletons = ({ count = 8 }) => {
  return (
    <div className="py-12 container mx-auto px-4">
      <div className="mb-8 flex items-center gap-3 animate-pulse">
        <div className="h-1 w-12 bg-gray-200 dark:bg-gray-800 rounded-full"></div>
        <div className="w-32 h-5 bg-gray-200 dark:bg-gray-800 rounded"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: count }).map((_, index) => (
          <RecipeSkeleton key={index} />
        ))}
      </div>
    </div>
  );
};

export default LoadingSkeletons;
