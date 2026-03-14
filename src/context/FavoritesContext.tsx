import React, { createContext, useContext, useState, useEffect } from 'react';
import { Meal } from '../services/api';

interface FavoritesContextType {
  favorites: Meal[];
  addFavorite: (meal: Meal) => void;
  removeFavorite: (idMeal: string) => void;
  isFavorite: (idMeal: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Meal[]>(() => {
    const saved = localStorage.getItem('recipe-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('recipe-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (meal: Meal) => {
    setFavorites((prev) => {
      if (prev.find((m) => m.idMeal === meal.idMeal)) return prev;
      return [...prev, meal];
    });
  };

  const removeFavorite = (idMeal: string) => {
    setFavorites((prev) => prev.filter((m) => m.idMeal !== idMeal));
  };

  const isFavorite = (idMeal: string) => {
    return favorites.some((m) => m.idMeal === idMeal);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
