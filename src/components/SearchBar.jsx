import { useState } from 'react';
import { FaSearch, FaTimes, FaCarrot } from 'react-icons/fa';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [searchMode, setSearchMode] = useState('recipe');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query, searchMode);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('', searchMode);
  };

  return (
    <div data-tour="search" className="w-full max-w-2xl mx-auto">
      <div className="flex justify-center gap-2 mb-3">
        <button
          onClick={() => setSearchMode('recipe')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
            searchMode === 'recipe'
              ? 'bg-orange-600 text-white'
              : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
          }`}
        >
          Recipe Name
        </button>
        <button
          onClick={() => setSearchMode('ingredient')}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
            searchMode === 'ingredient'
              ? 'bg-orange-600 text-white'
              : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
          }`}
        >
          <FaCarrot className="w-3.5 h-3.5" />
          Ingredient
        </button>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchMode === 'recipe' ? 'Search for recipes...' : 'Search by ingredient...'}
            className="w-full pl-12 pr-24 py-4 rounded-2xl bg-white dark:bg-slate-800 border-2 border-gray-200 dark:border-slate-700 focus:border-orange-500 dark:focus:border-orange-400 focus:outline-none focus:ring-4 focus:ring-orange-500/20 dark:focus:ring-orange-400/20 transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 shadow-lg"
          />
          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-14 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors"
            >
              <FaTimes className="w-4 h-4 text-gray-400" />
            </button>
          )}
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-xl transition-colors"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBar;
