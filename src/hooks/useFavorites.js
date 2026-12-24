import { useEffect, useState } from "react";
import { storageKeys } from "../constants/storageKeys";

const STORAGE_KEY = storageKeys.favorites;
const FAVORITES_EVENT = "favorites:changed";

function readFavorites() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState(readFavorites);

  useEffect(() => {
    const syncFavorites = () => setFavoriteIds(readFavorites());
    window.addEventListener(FAVORITES_EVENT, syncFavorites);
    window.addEventListener("storage", syncFavorites);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, syncFavorites);
      window.removeEventListener("storage", syncFavorites);
    };
  }, []);

  const setFavorites = (ids) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    setFavoriteIds(ids);
    window.dispatchEvent(new Event(FAVORITES_EVENT));
  };

  const toggleFavorite = (id) => {
    const isFavorite = favoriteIds.includes(id);
    setFavorites(
      isFavorite
        ? favoriteIds.filter((favoriteId) => favoriteId !== id)
        : [...favoriteIds, id],
    );
  };

  return {
    favoriteIds,
    isFavorite: (id) => favoriteIds.includes(id),
    toggleFavorite,
  };
}
