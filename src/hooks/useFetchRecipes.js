import { useState, useEffect, useCallback } from 'react';
import { searchRecipes, searchByIngredient } from '../services/recipeService';

const useFetchRecipes = (query, searchMode = 'recipe', delay = 300) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRecipes = useCallback(async (searchQuery, mode) => {
    if (!searchQuery || searchQuery.trim() === '') {
      setRecipes([]);
      setLoading(false);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const searchFn = mode === 'ingredient' ? searchByIngredient : searchRecipes;
      const data = await searchFn(searchQuery);
      setRecipes(data.meals || []);
    } catch (err) {
      setError(err.message);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchRecipes(query, searchMode);
    }, delay);

    return () => clearTimeout(timeoutId);
  }, [query, searchMode, delay, fetchRecipes]);

  return { recipes, loading, error };
};

export default useFetchRecipes;
