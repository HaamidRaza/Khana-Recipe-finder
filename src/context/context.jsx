import React, { createContext, useEffect, useState } from "react";

export const GlobalContext = createContext(null);

import { useToast } from "../components/ToastNotifications.jsx";

const GlobalState = ({ children }) => {
  const [searchParam, setSearchParam] = useState("");
  const [loading, setLoading] = useState(false);
  const [recipeList, setRecipeList] = useState([]);
  const [recipeDetails, setRecipeDetails] = useState(null);

  const [favouritesList, setfavouritesList] = useState(() => {
    const storedFavorites = localStorage.getItem("favorites");
    return storedFavorites ? JSON.parse(storedFavorites) : [];
  });

  const { toasts, addToast, removeToast } = useToast();

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme : "light";
  });

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    const value = event.searchValue || searchParam;
    try {
      const response = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes?search=${value}`
      );

      const data = await response.json();

      if (data?.data?.recipes) {
        setRecipeList(data.data.recipes);
      } else {
        setRecipeList([]); // Set empty array if no recipes found
      }

      setLoading(false);
    } catch (e) {
      console.log(e);
      setRecipeList([]); // Clear list on error
      setLoading(false);
    }
  }

  function addFavourite(currItem) {
    let copy = [...favouritesList];
    const index = copy.findIndex((item) => item.id === currItem.id);

    if (index === -1) {
      copy.push(currItem);
      addToast("Added to Favourites! ❤️", "added");
    } else {
      copy.splice(index, 1);
      addToast("Removed from Favourites", "removed");
    }

    setfavouritesList(copy);
    localStorage.setItem("favorites", JSON.stringify(copy));
  }

  // Sync localStorage if favouritesList changes
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favouritesList));
  }, [favouritesList]);

  const handleSuggestionClick = (suggestion) => {
    setSearchParam(suggestion);
    setShowSuggestions(false);
    handleSubmit({ preventDefault: () => {} }, suggestion);
  };

  return (
    <GlobalContext.Provider
      value={{
        searchParam,
        loading,
        recipeList,
        setSearchParam,
        handleSubmit,
        recipeDetails,
        setRecipeDetails,
        addFavourite,
        favouritesList,
        theme,
        setTheme,
        toasts,
        removeToast,
        handleSuggestionClick,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalState;
