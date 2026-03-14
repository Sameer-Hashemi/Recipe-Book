import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Meal } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import { motion } from 'motion/react';

interface RecipeCardProps {
  meal: Meal;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ meal }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(meal.idMeal);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorite) {
      removeFavorite(meal.idMeal);
    } else {
      addFavorite(meal);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative bg-white dark:bg-zinc-800 rounded-2xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-zinc-100 dark:border-zinc-700/50"
    >
      <Link to={`/recipe/${meal.idMeal}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-zinc-900">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-5">
          <h3 className="font-sans font-semibold text-zinc-900 dark:text-zinc-100 text-lg leading-tight mb-2 line-clamp-1">
            {meal.strMeal}
          </h3>
          <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
            {meal.strCategory && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {meal.strCategory}
              </span>
            )}
            {meal.strArea && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                {meal.strArea}
              </span>
            )}
          </div>
        </div>
      </Link>
      <button
        onClick={handleFavoriteClick}
        className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm text-zinc-500 dark:text-zinc-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors shadow-sm"
        aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart
          className={`w-5 h-5 ${favorite ? 'fill-rose-500 text-rose-500 dark:text-rose-500' : ''}`}
        />
      </button>
    </motion.div>
  );
};
