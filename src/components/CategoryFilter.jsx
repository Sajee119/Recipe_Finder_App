import { useState, useEffect } from 'react';
import { getCategories } from '../services/recipeService';

const CategoryFilter = ({ onSelectCategory, selectedCategory }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategories();
        setCategories(data.categories || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading) return null;

  return (
    <div className="flex flex-wrap justify-center gap-2 mt-6">
      <button
        onClick={() => onSelectCategory(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
          selectedCategory === null
            ? 'bg-orange-600 text-white shadow-md'
            : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700'
        }`}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.idCategory}
          onClick={() => onSelectCategory(category.strCategory)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedCategory === category.strCategory
              ? 'bg-orange-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700'
          }`}
        >
          {category.strCategory}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
