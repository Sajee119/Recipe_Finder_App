import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaHeart, FaGlobe, FaYoutube, FaShare, FaPrint, FaClipboard, FaListUl, FaWeightHanging, FaListOl, FaTags, FaImage } from 'react-icons/fa';
import { getRecipeById, parseIngredients, formatInstructions } from '../services/recipeService';
import { useFavorites } from '../context/FavoritesContext';
import { useRecentlyViewed } from '../context/RecentlyViewedContext';
import Loader from '../components/Loader';
import PageTour from '../components/PageTour';

const DETAILS_TOUR_STEPS = [
  {
    id: 'details-welcome',
    title: 'Recipe Details',
    description: 'Here you can view the complete recipe with ingredients, instructions, and helpful tools.',
    target: null,
    position: 'center',
    icon: FaListUl,
  },
  {
    id: 'recipe-image',
    title: 'Recipe Image',
    description: 'The hero image shows the finished dish. Category and cuisine badges are displayed at the bottom.',
    target: '[data-tour="recipe-image"]',
    position: 'bottom',
    icon: FaImage,
  },
  {
    id: 'recipe-actions',
    title: 'Action Buttons',
    description: 'Save to favorites, share the recipe link, or print it for offline use. Watch the video tutorial if available.',
    target: '[data-tour="recipe-actions"]',
    position: 'bottom',
    icon: FaHeart,
  },
  {
    id: 'ingredients',
    title: 'Ingredients List',
    description: 'See all ingredients with exact measurements. Use the servings adjuster (+/-) to scale quantities up or down.',
    target: '[data-tour="ingredients"]',
    position: 'right',
    icon: FaWeightHanging,
  },
  {
    id: 'instructions',
    title: 'Step-by-Step Instructions',
    description: 'Follow numbered cooking steps. Each step is clearly separated for easy reading while you cook.',
    target: '[data-tour="instructions"]',
    position: 'left',
    icon: FaListOl,
  },
  {
    id: 'recipe-tags',
    title: 'Tags & Video',
    description: 'Tags help you discover similar recipes. The "Watch Video" button opens a YouTube cooking tutorial.',
    target: '[data-tour="recipe-tags"]',
    position: 'top',
    icon: FaTags,
  },
];

const RecipeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { addRecentlyViewed } = useRecentlyViewed();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [servings, setServings] = useState(4);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getRecipeById(id);
        if (data.meals) {
          setRecipe(data.meals[0]);
          addRecentlyViewed(data.meals[0]);
        } else {
          setError('Recipe not found');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id, addRecentlyViewed]);

  const handleFavoriteClick = () => {
    if (!recipe) return;
    if (isFavorite(recipe.idMeal)) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/recipe/${id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: recipe?.strMeal,
          url: shareUrl,
        });
      } catch {
        copyToClipboard(shareUrl);
      }
    } else {
      copyToClipboard(shareUrl);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950">
        <Loader message="Loading recipe details..." />
      </div>
    );
  }

  if (error || !recipe) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            {error || 'Recipe not found'}
          </h2>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-xl transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const ingredients = parseIngredients(recipe);
  const instructions = formatInstructions(recipe.strInstructions);

  const parseFraction = (str) => {
    const parts = str.split('/');
    if (parts.length === 2) {
      return parseFloat(parts[0]) / parseFloat(parts[1]);
    }
    const mixed = str.match(/^(\d+)\s+(\d+)\/(\d+)$/);
    if (mixed) {
      return parseInt(mixed[1]) + parseInt(mixed[2]) / parseInt(mixed[3]);
    }
    return parseFloat(str);
  };

  const adjustQuantity = (measure) => {
    if (!measure) return '';
    const match = measure.match(/^([\d/.\s]+)\s*(.*)$/);
    if (!match) return measure;
    const [, amount, unit] = match;
    let numeric = parseFraction(amount.replace(/\s+/g, ' ').trim());
    if (isNaN(numeric)) return measure;
    const adjusted = (numeric / 4) * servings;
    const rounded = Math.round(adjusted * 100) / 100;
    return unit ? `${rounded} ${unit}` : `${rounded}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 print:bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors mb-6 print:hidden"
        >
          <FaArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div data-tour="recipe-image" className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-xl">
          <div className="relative">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-64 sm:h-80 lg:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                {recipe.strMeal}
              </h1>
              <div className="flex flex-wrap gap-3">
                {recipe.strCategory && (
                  <span className="px-4 py-1.5 bg-orange-600/90 text-white text-sm font-medium rounded-full">
                    {recipe.strCategory}
                  </span>
                )}
                {recipe.strArea && (
                  <span className="px-4 py-1.5 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full flex items-center gap-1.5">
                    <FaGlobe className="w-3.5 h-3.5" />
                    {recipe.strArea}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div data-tour="recipe-actions" className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleFavoriteClick}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                    isFavorite(recipe.idMeal)
                      ? 'bg-red-500 text-white hover:bg-red-600'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <FaHeart className="w-4 h-4" />
                  {isFavorite(recipe.idMeal) ? 'Saved' : 'Save'}
                </button>
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-xl font-medium transition-all"
                >
                  {copied ? <FaClipboard className="w-4 h-4 text-green-500" /> : <FaShare className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Share'}
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-xl font-medium transition-all"
                >
                  <FaPrint className="w-4 h-4" />
                  Print
                </button>
              </div>
              {recipe.strYoutube && (
                <a
                  href={recipe.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors"
                >
                  <FaYoutube className="w-4 h-4" />
                  Watch Video
                </a>
              )}
            </div>

            <div data-tour="ingredients" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Ingredients
                  </h2>
                  <div className="flex items-center gap-2 bg-gray-100 dark:bg-slate-800 rounded-xl px-3 py-1.5 print:hidden">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Servings:</span>
                    <button
                      onClick={() => setServings((s) => Math.max(1, s - 1))}
                      className="w-7 h-7 flex items-center justify-center bg-white dark:bg-slate-700 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors font-bold text-gray-700 dark:text-gray-300"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-semibold text-gray-900 dark:text-white">{servings}</span>
                    <button
                      onClick={() => setServings((s) => s + 1)}
                      className="w-7 h-7 flex items-center justify-center bg-white dark:bg-slate-700 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors font-bold text-gray-700 dark:text-gray-300"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="bg-gray-50 dark:bg-slate-800 rounded-2xl p-5">
                  <ul className="space-y-3">
                    {ingredients.map((ing, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-3 py-2 border-b border-gray-200 dark:border-slate-700 last:border-0"
                      >
                        <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-700 dark:text-gray-300">
                          <span className="font-medium text-orange-600 dark:text-orange-400">
                            {adjustQuantity(ing.measure)}
                          </span>{' '}
                          {ing.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div data-tour="instructions" className="lg:col-span-2">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Instructions
                </h2>
                <div className="space-y-4">
                  {instructions.map((step, index) => (
                    <div
                      key={index}
                      className="flex gap-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-xl"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                {recipe.strTags && (
                  <div data-tour="recipe-tags" className="mt-8">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Tags
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {recipe.strTags.split(',').map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 text-sm rounded-full"
                        >
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <PageTour steps={DETAILS_TOUR_STEPS} storageKey="recipe-details-tour" />
    </div>
  );
};

export default RecipeDetails;
