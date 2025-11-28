import React, { useState, useRef, useEffect } from "react";
import { Search, Clock, TrendingUp } from "lucide-react";

const SearchWithSuggestions = ({
  searchParam,
  setSearchParam,
  handleSubmit,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const searchRef = useRef(null);

  // Popular suggestions
  const popularSuggestions = [
    "pasta",
    "chicken",
    "pizza",
    "salad",
    "soup",
    "dessert",
    "curry",
    "sandwich",
    "steak",
    "tacos",
  ];

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchParam.trim()) {
      // Save to recent searches
      const updated = [
        searchParam,
        ...recentSearches.filter((s) => s !== searchParam),
      ].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem("recentSearches", JSON.stringify(updated));
      setShowSuggestions(false);
    }
    handleSubmit(e);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchParam(suggestion);
    setShowSuggestions(false);

    // call submit directly with the suggestion value
    setTimeout(() => {
      handleSubmit({
        preventDefault: () => {},
        searchValue: suggestion,
      });
    }, 0);
  };

  return (
    <form
      onSubmit={handleSearchSubmit}
      className="relative w-full lg:w-auto flex-1 max-w-md"
      ref={searchRef}
    >
      <div className="relative group">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 group-focus-within:text-orange-500 transition-colors duration-200" />
        <input
          type="text"
          name="search"
          value={searchParam}
          onChange={(e) => setSearchParam(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          placeholder="Search recipes..."
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl outline-none
                   bg-gray-50 dark:bg-gray-900 
                   text-gray-900 dark:text-gray-100
                   border-2 border-transparent
                   focus:border-orange-400 dark:focus:border-orange-500
                   transition-all duration-200
                   placeholder:text-gray-400 dark:placeholder:text-gray-600"
        />
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border-2 border-gray-100 dark:border-gray-800 overflow-hidden z-50">
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="p-2">
              <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
                <Clock className="w-4 h-4" />
                Recent
              </div>
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSuggestionClick(search)}
                  className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-950 text-gray-700 dark:text-gray-300 transition-colors"
                >
                  {search}
                </button>
              ))}
            </div>
          )}

          {/* Divider */}
          {recentSearches.length > 0 && (
            <div className="h-px bg-gray-200 dark:bg-gray-800 mx-2"></div>
          )}

          {/* Popular Suggestions */}
          <div className="p-2">
            <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400">
              <TrendingUp className="w-4 h-4" />
              Popular
            </div>
            <div className="grid grid-cols-2 gap-1">
              {popularSuggestions.slice(0, 6).map((suggestion, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-left px-4 py-2.5 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-950 text-gray-700 dark:text-gray-300 transition-colors text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </form>
  );
};

export default SearchWithSuggestions;
