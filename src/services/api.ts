export const API_BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Interface defining the structure of a Meal object returned by TheMealDB API
export interface Meal {
  idMeal: string;
  strMeal: string;
  strDrinkAlternate: string | null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string | null;
  // Ingredients and measurements
  strIngredient1: string | null;
  strIngredient2: string | null;
  strIngredient3: string | null;
  strIngredient4: string | null;
  strIngredient5: string | null;
  strIngredient6: string | null;
  strIngredient7: string | null;
  strIngredient8: string | null;
  strIngredient9: string | null;
  strIngredient10: string | null;
  strIngredient11: string | null;
  strIngredient12: string | null;
  strIngredient13: string | null;
  strIngredient14: string | null;
  strIngredient15: string | null;
  strIngredient16: string | null;
  strIngredient17: string | null;
  strIngredient18: string | null;
  strIngredient19: string | null;
  strIngredient20: string | null;
  strMeasure1: string | null;
  strMeasure2: string | null;
  strMeasure3: string | null;
  strMeasure4: string | null;
  strMeasure5: string | null;
  strMeasure6: string | null;
  strMeasure7: string | null;
  strMeasure8: string | null;
  strMeasure9: string | null;
  strMeasure10: string | null;
  strMeasure11: string | null;
  strMeasure12: string | null;
  strMeasure13: string | null;
  strMeasure14: string | null;
  strMeasure15: string | null;
  strMeasure16: string | null;
  strMeasure17: string | null;
  strMeasure18: string | null;
  strMeasure19: string | null;
  strMeasure20: string | null;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;
}

// Fetch recipes by name
export const searchMealsByName = async (name: string): Promise<Meal[]> => {
  const response = await fetch(`${API_BASE_URL}/search.php?s=${name}`);
  const data = await response.json();
  return data.meals || [];
};

// Fetch recipes by main ingredient
export const searchMealsByIngredient = async (ingredient: string): Promise<Meal[]> => {
  const response = await fetch(`${API_BASE_URL}/filter.php?i=${ingredient}`);
  const data = await response.json();
  return data.meals || [];
};

// Fetch recipes by category
export const filterMealsByCategory = async (category: string): Promise<Meal[]> => {
  const response = await fetch(`${API_BASE_URL}/filter.php?c=${category}`);
  const data = await response.json();
  return data.meals || [];
};

// Fetch recipes by area/cuisine
export const filterMealsByArea = async (area: string): Promise<Meal[]> => {
  const response = await fetch(`${API_BASE_URL}/filter.php?a=${area}`);
  const data = await response.json();
  return data.meals || [];
};

// Fetch full recipe details by ID
export const getMealDetails = async (id: string): Promise<Meal | null> => {
  const response = await fetch(`${API_BASE_URL}/lookup.php?i=${id}`);
  const data = await response.json();
  return data.meals ? data.meals[0] : null;
};

// Fetch list of all categories
export const getCategories = async (): Promise<{ strCategory: string }[]> => {
  const response = await fetch(`${API_BASE_URL}/list.php?c=list`);
  const data = await response.json();
  return data.meals || [];
};

// Fetch list of all areas/cuisines
export const getAreas = async (): Promise<{ strArea: string }[]> => {
  const response = await fetch(`${API_BASE_URL}/list.php?a=list`);
  const data = await response.json();
  return data.meals || [];
};
