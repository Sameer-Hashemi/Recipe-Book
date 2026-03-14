import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ChefHat } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { RecipeCard } from '../components/RecipeCard';
import { Link } from 'react-router-dom';

export const Favorites: React.FC = () => {
  const { favorites } = useFavorites();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
          Your Favorite Recipes
        </h1>
      </div>

      {favorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-zinc-800 rounded-3xl border border-zinc-100 dark:border-zinc-700/50 shadow-sm">
          <ChefHat className="w-16 h-16 text-zinc-300 dark:text-zinc-600 mb-6" />
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
            No favorites yet
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-md text-center">
            Start exploring our collection of delicious recipes and save your favorites here for easy access later.
          </p>
          <Link
            to="/"
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-medium transition-colors shadow-sm"
          >
            Explore Recipes
          </Link>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {favorites.map((meal) => (
              <RecipeCard key={meal.idMeal} meal={meal} />
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </motion.div>
  );
};
