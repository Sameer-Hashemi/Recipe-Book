import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, Loader2, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Meal,
  searchMealsByName,
  searchMealsByIngredient,
  filterMealsByCategory,
  filterMealsByArea,
  getCategories,
  getAreas,
} from '../services/api';
import { RecipeCard } from '../components/RecipeCard';

export const Home: React.FC = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState<'name' | 'ingredient'>('name');

  const [categories, setCategories] = useState<{ strCategory: string }[]>([]);
  const [areas, setAreas] = useState<{ strArea: string }[]>([]);

  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedArea, setSelectedArea] = useState<string>('');

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [cats, ars, initialMeals] = await Promise.all([
        getCategories(),
        getAreas(),
        searchMealsByName(''),
      ]);
      setCategories(cats);
      setAreas(ars);
      setMeals(initialMeals);
    } catch (err) {
      setError('Failed to fetch initial data. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      fetchInitialData();
      return;
    }

    setLoading(true);
    setError(null);
    setSelectedCategory('');
    setSelectedArea('');

    try {
      let results: Meal[] = [];
      if (searchType === 'name') {
        results = await searchMealsByName(searchTerm);
      } else {
        results = await searchMealsByIngredient(searchTerm);
      }
      setMeals(results);
      if (results.length === 0) {
        setError('No recipes found. Try a different search term.');
      }
    } catch (err) {
      setError('An error occurred while searching.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterCategory = async (category: string) => {
    setSelectedCategory(category);
    setSelectedArea('');
    setSearchTerm('');
    setLoading(true);
    setError(null);

    try {
      if (!category) {
        const results = await searchMealsByName('');
        setMeals(results);
      } else {
        const results = await filterMealsByCategory(category);
        setMeals(results);
        if (results.length === 0) setError('No recipes found in this category.');
      }
    } catch (err) {
      setError('An error occurred while filtering.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterArea = async (area: string) => {
    setSelectedArea(area);
    setSelectedCategory('');
    setSearchTerm('');
    setLoading(true);
    setError(null);

    try {
      if (!area) {
        const results = await searchMealsByName('');
        setMeals(results);
      } else {
        const results = await filterMealsByArea(area);
        setMeals(results);
        if (results.length === 0) setError('No recipes found in this area.');
      }
    } catch (err) {
      setError('An error occurred while filtering.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="flex flex-col md:flex-row gap-6 mb-8 items-start md:items-center justify-between">
        <div className="w-full md:w-1/2 lg:w-1/3">
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-zinc-400 group-focus-within:text-emerald-500 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-24 py-3 border border-zinc-200 dark:border-zinc-700 rounded-xl leading-5 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all shadow-sm"
              placeholder={`Search by ${searchType}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute inset-y-0 right-0 flex items-center">
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value as 'name' | 'ingredient')}
                className="h-full py-0 pl-2 pr-7 border-transparent bg-transparent text-zinc-500 dark:text-zinc-400 sm:text-sm rounded-r-xl focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option value="name">Name</option>
                <option value="ingredient">Ingredient</option>
              </select>
            </div>
          </form>
        </div>

        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none min-w-[150px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-4 w-4 text-zinc-400" />
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => handleFilterCategory(e.target.value)}
              className="block w-full pl-10 pr-8 py-2.5 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 sm:text-sm focus:ring-emerald-500 focus:border-emerald-500 shadow-sm appearance-none"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.strCategory} value={cat.strCategory}>
                  {cat.strCategory}
                </option>
              ))}
            </select>
          </div>

          <div className="relative flex-1 md:flex-none min-w-[150px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-4 w-4 text-zinc-400" />
            </div>
            <select
              value={selectedArea}
              onChange={(e) => handleFilterArea(e.target.value)}
              className="block w-full pl-10 pr-8 py-2.5 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 sm:text-sm focus:ring-emerald-500 focus:border-emerald-500 shadow-sm appearance-none"
            >
              <option value="">All Cuisines</option>
              {areas.map((area) => (
                <option key={area.strArea} value={area.strArea}>
                  {area.strArea}
                </option>
              ))}
            </select>
          </div>
          
          {(searchTerm || selectedCategory || selectedArea) && (
             <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('');
                setSelectedArea('');
                fetchInitialData();
              }}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl transition-colors"
             >
               <RefreshCw className="w-4 h-4" />
               Clear
             </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-4" />
          <p className="text-zinc-500 dark:text-zinc-400 font-medium">Fetching delicious recipes...</p>
        </div>
      ) : error ? (
        <div className="text-center py-20 bg-rose-50 dark:bg-rose-500/10 rounded-2xl border border-rose-100 dark:border-rose-500/20">
          <p className="text-rose-600 dark:text-rose-400 font-medium text-lg">{error}</p>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {meals.map((meal) => (
              <RecipeCard key={meal.idMeal} meal={meal} />
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </motion.div>
  );
};
