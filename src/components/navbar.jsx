import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { GlobalContext } from "../context/context";
import { Search, Heart, Moon, Sun } from "lucide-react";
import SearchWithSuggestions from "../components/searchWithSuggestions.jsx";

const Navbar = () => {
  const { searchParam, setSearchParam, handleSubmit, theme, setTheme } =
    useContext(GlobalContext);

  return (
    <nav className="py-6 container mx-auto px-4">
      <div className="relative">
        {/* Decorative top border */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-52 h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent rounded-full"></div>

        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-8">
          {/* Logo */}
          <div className="relative group">
            <h2 className="text-3xl font-bold tracking-tight">
              <NavLink
                to="/"
                className="relative inline-block dark:text-white text-gray-900"
              >
                <span className="relative z-10">Khana</span>
                <span className="relative z-10 text-orange-500">Banana</span>
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-400 group-hover:w-full transition-all duration-300"></div>
              </NavLink>
            </h2>
          </div>

          {/* Search Bar */}
          <SearchWithSuggestions
            searchParam={searchParam}
            setSearchParam={setSearchParam}
            handleSubmit={handleSubmit}
          />
          {/* <div className="relative group"> */}
            {/* <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 group-focus-within:text-orange-500 transition-colors duration-200" />
            <input
              type="text"
              name="search"
              value={searchParam}
              onChange={(e) => setSearchParam(e.target.value)}
              placeholder="Search recipes..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl outline-none
                         bg-gray-50 dark:bg-gray-900 
                         text-gray-900 dark:text-gray-100
                         border-2 border-transparent
                         focus:border-orange-400 dark:focus:border-orange-500
                         transition-all duration-200
                         placeholder:text-gray-400 dark:placeholder:text-gray-600"
            />
          </div> */}

          {/* Navigation Links */}
          <ul className="flex items-center gap-8">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `relative font-medium transition-colors duration-200 group
                  ${
                    isActive
                      ? "text-orange-500 dark:text-orange-400"
                      : "text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400"
                  }`
                }
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-200"></span>
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/favourites"
                className={({ isActive }) =>
                  `relative font-medium transition-colors duration-200 group flex items-center gap-2
                  ${
                    isActive
                      ? "text-orange-500 dark:text-orange-400"
                      : "text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400"
                  }`
                }
              >
                <Heart className="w-4 h-4" />
                Favourites
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 group-hover:w-full transition-all duration-200"></span>
              </NavLink>
            </li>

            <li>
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 
                         hover:bg-orange-100 dark:hover:bg-orange-950
                         text-gray-700 dark:text-gray-300
                         hover:text-orange-600 dark:hover:text-orange-400
                         transition-all duration-200 group"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5 group-hover:rotate-180 transition-transform duration-300" />
                ) : (
                  <Moon className="w-5 h-5 group-hover:-rotate-12 transition-transform duration-300" />
                )}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
