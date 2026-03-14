import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Youtube, Heart, Loader2, ChefHat, Clock, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Meal, getMealDetails } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';

export const RecipeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getMealDetails(id);
        if (data) {
          setMeal(data);
        } else {
          setError('Recipe not found.');
        }
      } catch (err) {
        setError('Failed to fetch recipe details.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-emerald-500 animate-spin mb-4" />
        <p className="text-zinc-500 dark:text-zinc-400 font-medium text-lg">Preparing your recipe...</p>
      </div>
    );
  }

  if (error || !meal) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <div className="bg-rose-50 dark:bg-rose-500/10 rounded-2xl p-8 border border-rose-100 dark:border-rose-500/20">
          <p className="text-rose-600 dark:text-rose-400 font-medium text-xl mb-6">{error || 'Recipe not found'}</p>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-medium transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const favorite = isFavorite(meal.idMeal);

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFavorite(meal.idMeal);
    } else {
      addFavorite(meal);
    }
  };

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}` as keyof Meal];
    const measure = meal[`strMeasure${i}` as keyof Meal];
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push({
        ingredient,
        measure: measure || '',
      });
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 mb-8 transition-colors group font-medium"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back to recipes
      </button>

      <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-700/50 overflow-hidden">
        <div className="relative h-64 sm:h-80 md:h-96 w-full">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {meal.strCategory && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-500/20 text-emerald-100 backdrop-blur-md border border-emerald-500/30">
                  {meal.strCategory}
                </span>
              )}
              {meal.strArea && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-500/20 text-indigo-100 backdrop-blur-md border border-indigo-500/30">
                  {meal.strArea}
                </span>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">
              {meal.strMeal}
            </h1>
          </div>

          <button
            onClick={handleFavoriteClick}
            className="absolute top-6 right-6 p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white transition-colors border border-white/10"
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              className={`w-6 h-6 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`}
            />
          </button>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-1 space-y-8">
              <section>
                <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 flex items-center gap-2">
                  <ChefHat className="w-6 h-6 text-emerald-500" />
                  Ingredients
                </h2>
                <ul className="space-y-3">
                  {ingredients.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-zinc-100 dark:border-zinc-700/50 last:border-0"
                    >
                      <span className="font-medium text-zinc-800 dark:text-zinc-200 capitalize">
                        {item.ingredient}
                      </span>
                      <span className="text-zinc-500 dark:text-zinc-400 text-sm font-mono bg-zinc-100 dark:bg-zinc-900 px-2 py-1 rounded-md">
                        {item.measure}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {meal.strYoutube && (
                <section>
                  <a
                    href={meal.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 px-6 bg-rose-50 hover:bg-rose-100 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 rounded-2xl font-semibold transition-colors border border-rose-200 dark:border-rose-500/20"
                  >
                    <Youtube className="w-6 h-6" />
                    Watch Video Tutorial
                  </a>
                </section>
              )}
            </div>

            <div className="lg:col-span-2">
              <section>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 font-serif">
                  Instructions
                </h2>
                <div className="prose prose-zinc dark:prose-invert max-w-none">
                  {meal.strInstructions ? meal.strInstructions.split('\n').map((paragraph, index) => {
                    if (!paragraph.trim()) return null;
                    return (
                      <p key={index} className="mb-4 text-zinc-600 dark:text-zinc-300 leading-relaxed text-lg">
                        {paragraph}
                      </p>
                    );
                  }) : <p className="text-zinc-500 italic">No instructions provided.</p>}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
