import { Link } from 'react-router-dom';
import { FaUtensils, FaHeart, FaMoon, FaSun, FaInfoCircle } from 'react-icons/fa';
import { useFavorites } from '../context/FavoritesContext';
import { useDarkMode } from '../context/DarkModeContext';

const Navbar = () => {
  const { favorites } = useFavorites();
  const { darkMode, toggleDarkMode } = useDarkMode();

  return (
    <nav data-tour="navbar" className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors"
          >
            <FaUtensils className="w-6 h-6" />
            <span>Recipe Finder</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              to="/favorites"
              className="relative flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              <FaHeart className="w-5 h-5 text-red-500" />
              <span className="hidden sm:inline">Favorites</span>
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </Link>

            <Link
              to="/about"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              <FaInfoCircle className="w-5 h-5 text-blue-500" />
              <span className="hidden sm:inline">About</span>
            </Link>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <FaSun className="w-5 h-5 text-yellow-400" />
              ) : (
                <FaMoon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
