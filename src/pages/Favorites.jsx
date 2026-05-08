import { Link } from 'react-router-dom';
import { FaHeart, FaArrowLeft, FaTrash, FaBookmark, FaExternalLinkAlt, FaTimesCircle } from 'react-icons/fa';
import { useFavorites } from '../context/FavoritesContext';
import PageTour from '../components/PageTour';

const FAVORITES_TOUR_STEPS = [
  {
    id: 'favorites-welcome',
    title: 'Your Favorites',
    description: 'This page shows all the recipes you have saved. Access them quickly anytime you want to cook something you love.',
    target: null,
    position: 'center',
    icon: FaHeart,
  },
  {
    id: 'favorites-grid',
    title: 'Saved Recipe Cards',
    description: 'Your saved recipes are displayed as cards. Click any card to open the full recipe details again.',
    target: '[data-tour="favorites-grid"]',
    position: 'left',
    icon: FaBookmark,
  },
  {
    id: 'view-recipe',
    title: 'View Full Recipe',
    description: 'Click the image or recipe name to navigate to the full recipe page with ingredients, instructions, and cooking videos.',
    target: '[data-tour="view-recipe"]',
    position: 'bottom',
    icon: FaExternalLinkAlt,
  },
  {
    id: 'remove-favorite',
    title: 'Remove from Favorites',
    description: 'Use the "Remove" button below each recipe to unsave it. You can always add it back later from the recipe page.',
    target: '[data-tour="remove-favorite"]',
    position: 'top',
    icon: FaTimesCircle,
  },
  {
    id: 'empty-state',
    title: 'Empty State',
    description: 'When no favorites are saved, you will see this screen with a link back to browse recipes. Start saving your favorites!',
    target: '[data-tour="empty-state"]',
    position: 'top',
    icon: FaHeart,
  },
];

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
          >
            <FaArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
          <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700"></div>
        </div>

        <div className="flex items-center gap-3 mb-8">
          <FaHeart className="w-8 h-8 text-red-500" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Your Favorites
          </h1>
        </div>

        {favorites.length === 0 ? (
          <div data-tour="empty-state" className="text-center py-16">
            <FaHeart className="w-16 h-16 text-gray-300 dark:text-slate-700 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              No favorites yet
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Start saving your favorite recipes to see them here.
            </p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-xl transition-colors"
            >
              Browse Recipes
            </Link>
          </div>
        ) : (
          <div data-tour="favorites-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((recipe) => (
              <div
                key={recipe.idMeal}
                className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 animate-fadeIn"
              >
                <Link data-tour="view-recipe" to={`/recipe/${recipe.idMeal}`} className="block">
                  <div className="relative overflow-hidden">
                    <img
                      src={recipe.strMealThumb}
                      alt={recipe.strMeal}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      {recipe.strMeal}
                    </h3>
                    {recipe.strCategory && (
                      <span className="inline-block mt-2 px-3 py-1 text-xs font-medium bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full">
                        {recipe.strCategory}
                      </span>
                    )}
                  </div>
                </Link>
                <div data-tour="remove-favorite" className="px-4 pb-4">
                  <button
                    onClick={() => removeFavorite(recipe.idMeal)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-xl transition-colors text-sm font-medium"
                  >
                    <FaTrash className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <PageTour steps={FAVORITES_TOUR_STEPS} storageKey="recipe-favorites-tour" />
    </div>
  );
};

export default Favorites;
