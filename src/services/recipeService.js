const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const searchRecipes = async (query) => {
  if (!query || query.trim() === '') {
    return { meals: [] };
  }
  const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch recipes');
  }
  const data = await response.json();
  return data;
};

export const searchByIngredient = async (ingredient) => {
  if (!ingredient || ingredient.trim() === '') {
    return { meals: [] };
  }
  const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch recipes by ingredient');
  }
  const data = await response.json();
  return data;
};

export const getRecipeById = async (id) => {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch recipe details');
  }
  const data = await response.json();
  return data;
};

export const getCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories.php`);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  const data = await response.json();
  return data;
};

export const getRecipesByCategory = async (category) => {
  const response = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch recipes by category');
  }
  const data = await response.json();
  return data;
};

export const getAreas = async () => {
  const response = await fetch(`${BASE_URL}/list.php?a=list`);
  if (!response.ok) {
    throw new Error('Failed to fetch areas');
  }
  const data = await response.json();
  return data;
};

export const getRecipesByArea = async (area) => {
  const response = await fetch(`${BASE_URL}/filter.php?a=${encodeURIComponent(area)}`);
  if (!response.ok) {
    throw new Error('Failed to fetch recipes by area');
  }
  const data = await response.json();
  return data;
};

export const getRandomRecipe = async () => {
  const response = await fetch(`${BASE_URL}/random.php`);
  if (!response.ok) {
    throw new Error('Failed to fetch random recipe');
  }
  const data = await response.json();
  return data;
};

export const parseIngredients = (meal) => {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        name: ingredient.trim(),
        measure: measure ? measure.trim() : '',
      });
    }
  }
  return ingredients;
};

export const formatInstructions = (instructions) => {
  if (!instructions) return [];
  return instructions
    .split('\n')
    .filter((step) => step.trim())
    .map((step) => step.replace(/^STEP \d+/i, '').trim())
    .filter((step) => step);
};
