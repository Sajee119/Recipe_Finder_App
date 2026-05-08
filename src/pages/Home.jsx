import { useState, useEffect, useCallback } from 'react';
import { FaSearch, FaFilter, FaUtensils, FaThLarge, FaClock, FaStar, FaPlus } from 'react-icons/fa';
import SearchBar from '../components/SearchBar';
import RecipeCard from '../components/RecipeCard';
import CategoryFilter from '../components/CategoryFilter';
import AreaFilter from '../components/AreaFilter';
import Loader from '../components/Loader';
import PageTour from '../components/PageTour';
import useFetchRecipes from '../hooks/useFetchRecipes';
import { getRecipesByCategory, getRecipesByArea, getRandomRecipe } from '../services/recipeService';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';

const ITEMS_PER_PAGE = 12;

const HOME_TOUR_STEPS = [
  {
    id: 'home-welcome',
    title: 'Welcome to the Home Page',
    description: 'This is your main hub for discovering recipes. Search, filter, or browse to find your next favorite dish.',
    target: null,
    position: 'center',
    icon: FaUtensils,
  },
  {
    id: 'search-bar',
    title: 'Search Bar',
    description: 'Search by recipe name or toggle to ingredient mode. Try searching "chicken" or switch to ingredient mode and type "tomatoes"!',
    target: '[data-tour="search"]',
    position: 'bottom',
    icon: FaSearch,
  },
  {
    id: 'category-filters',
    title: 'Category Filters',
    description: 'Quickly browse recipes by type: Beef, Chicken, Dessert, Pasta, Seafood, and more. Click any category to see matching recipes.',
    target: '[data-tour="category-filter"]',
    position: 'bottom',
    icon: FaFilter,
  },
  {
    id: 'cuisine-filters',
    title: 'Cuisine Filters',
    description: 'Explore global cuisines: Italian, Mexican, Japanese, Indian, French, Chinese, and many more. Find authentic dishes from around the world.',
    target: '[data-tour="area-filter"]',
    position: 'bottom',
    icon: FaStar,
  },
  {
    id: 'spotlight',
    title: 'Recipe Spotlight',
    description: 'See a featured "Recipe of the Day" or your "Recently Viewed" recipes when no filters are active. Click "View Recipe" to explore.',
    target: '[data-tour="spotlight"]',
    position: 'top',
    icon: FaStar,
  },
  {
    id: 'recipe-grid',
    title: 'Recipe Grid',
    description: 'Browse recipes in a responsive card layout. Click any card for full details. Use the heart icon to save favorites.',
    target: '[data-tour="recipe-grid"]',
    position: 'left',
    icon: FaThLarge,
  },
  {
    id: 'load-more',
    title: 'Load More',
    description: 'Recipes load 12 at a time for smooth browsing. Click "Load More" to see additional results without overwhelming the page.',
    target: '[data-tour="load-more"]',
    position: 'top',
    icon: FaPlus,
  },
];

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode, setSearchMode] = useState('recipe');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedArea, setSelectedArea] = useState(null);
  const [categoryRecipes, setCategoryRecipes] = useState([]);
  const [areaRecipes, setAreaRecipes] = useState([]);
  const [loadingFilter, setLoadingFilter] = useState(false);
  const [randomRecipe, setRandomRecipe] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const { recentlyViewed } = useRecentlyViewed();

  const { recipes, loading, error } = useFetchRecipes(searchQuery, searchMode);

  useEffect(() => {
    const fetchRandom = async () => {
      try {
        const data = await getRandomRecipe();
        if (data.meals) {
          setRandomRecipe(data.meals[0]);
        }
      } catch (err) {
        console.error('Error fetching random recipe:', err);
      }
    };
    fetchRandom();
  }, []);

  const fetchCategoryRecipes = useCallback(async (category) => {
    if (!category) {
      setCategoryRecipes([]);
      return;
    }
    setLoadingFilter(true);
    try {
      const data = await getRecipesByCategory(category);
      setCategoryRecipes(data.meals || []);
    } catch (err) {
      console.error('Error fetching category recipes:', err);
      setCategoryRecipes([]);
    } finally {
      setLoadingFilter(false);
    }
  }, []);

  const fetchAreaRecipes = useCallback(async (area) => {
    if (!area) {
      setAreaRecipes([]);
      return;
    }
    setLoadingFilter(true);
    try {
      const data = await getRecipesByArea(area);
      setAreaRecipes(data.meals || []);
    } catch (err) {
      console.error('Error fetching area recipes:', err);
      setAreaRecipes([]);
    } finally {
      setLoadingFilter(false);
    }
  }, []);

  const handleSearch = (query, mode) => {
    setSearchQuery(query);
    setSearchMode(mode);
    setSelectedCategory(null);
    setSelectedArea(null);
    setCurrentPage(1);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedArea(null);
    setSearchQuery('');
    setCurrentPage(1);
    fetchCategoryRecipes(category);
  };

  const handleAreaSelect = (area) => {
    setSelectedArea(area);
    setSelectedCategory(null);
    setSearchQuery('');
    setCurrentPage(1);
    fetchAreaRecipes(area);
  };

  const getDisplayRecipes = () => {
    if (searchQuery) return recipes;
    if (selectedCategory) return categoryRecipes;
    if (selectedArea) return areaRecipes;
    return [];
  };

  const displayRecipes = getDisplayRecipes();
  const isSearching = searchQuery ? loading : loadingFilter;
  const errorMessage = searchQuery ? error : null;

  const totalPages = Math.ceil(displayRecipes.length / ITEMS_PER_PAGE);
  const paginatedRecipes = displayRecipes.slice(0, currentPage * ITEMS_PER_PAGE);

  const loadMore = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const hasActiveFilters = searchQuery || selectedCategory || selectedArea;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Find Your Next <span className="text-orange-600 dark:text-orange-400">Favorite Recipe</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover delicious recipes from around the world. Search by name, ingredient, or browse by category and cuisine.
          </p>
        </div>

        <div data-tour="search">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div data-tour="category-filter">
          <CategoryFilter onSelectCategory={handleCategorySelect} selectedCategory={selectedCategory} />
        </div>
        <div data-tour="area-filter">
          <AreaFilter onSelectArea={handleAreaSelect} selectedArea={selectedArea} />
        </div>

        {!hasActiveFilters && recentlyViewed.length > 0 && (
          <div data-tour="spotlight" className="mt-10">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FaClock className="w-5 h-5 text-orange-500" />
                Recently Viewed
              </h2>
              <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700"></div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {recentlyViewed.slice(0, 5).map((recipe) => (
                <RecipeCard key={recipe.idMeal} recipe={recipe} />
              ))}
            </div>
          </div>
        )}

        {!hasActiveFilters && !recentlyViewed.length && randomRecipe && (
          <div data-tour="spotlight" className="mt-10">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FaStar className="w-5 h-5 text-amber-500" />
                Recipe of the Day
              </h2>
              <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative overflow-hidden rounded-2xl shadow-lg">
                <img
                  src={randomRecipe.strMealThumb}
                  alt={randomRecipe.strMeal}
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-lg">
                <span className="text-sm font-medium text-orange-600 dark:text-orange-400 mb-2">
                  {randomRecipe.strCategory}
                  {randomRecipe.strArea && ` • ${randomRecipe.strArea}`}
                </span>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {randomRecipe.strMeal}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 line-clamp-3 mb-4">
                  {randomRecipe.strInstructions?.substring(0, 150)}...
                </p>
                <a
                  href={`/recipe/${randomRecipe.idMeal}`}
                  className="inline-block px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-xl transition-colors text-center"
                >
                  View Recipe
                </a>
              </div>
            </div>
          </div>
        )}

        {hasActiveFilters && (
          <div className="mt-10">
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {searchQuery
                  ? `${searchMode === 'ingredient' ? 'Recipes with' : 'Results for'} "${searchQuery}"`
                  : selectedCategory
                    ? `${selectedCategory} Recipes`
                    : `${selectedArea} Cuisine`}
              </h2>
              <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700"></div>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {displayRecipes.length} result{displayRecipes.length !== 1 ? 's' : ''}
              </span>
            </div>

            {isSearching && <Loader message="Searching recipes..." />}

            {errorMessage && (
              <div className="text-center py-12">
                <p className="text-red-500 text-lg">{errorMessage}</p>
              </div>
            )}

            {!isSearching && displayRecipes.length === 0 && !errorMessage && (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  No recipes found. Try a different search or filter.
                </p>
              </div>
            )}

            {!isSearching && paginatedRecipes.length > 0 && (
              <>
                <div data-tour="recipe-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {paginatedRecipes.map((recipe) => (
                    <RecipeCard key={recipe.idMeal} recipe={recipe} />
                  ))}
                </div>

                {currentPage < totalPages && (
                  <div data-tour="load-more" className="flex justify-center mt-8">
                    <button
                      onClick={loadMore}
                      className="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-xl transition-colors shadow-lg hover:shadow-xl"
                    >
                      Load More ({displayRecipes.length - paginatedRecipes.length} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      <PageTour steps={HOME_TOUR_STEPS} storageKey="recipe-home-tour" />
    </div>
  );
};

export default Home;
