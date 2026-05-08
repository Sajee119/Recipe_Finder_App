import { FaGlobeAmericas } from 'react-icons/fa';

const VALID_AREAS = [
  'American', 'British', 'Canadian', 'Chinese', 'Croatian',
  'Dutch', 'Egyptian', 'Filipino', 'French', 'Greek',
  'Indian', 'Irish', 'Italian', 'Jamaican', 'Japanese',
  'Kenyan', 'Malaysian', 'Mexican', 'Moroccan', 'Polish',
  'Portuguese', 'Russian', 'Spanish', 'Thai', 'Tunisian',
  'Turkish', 'Ukrainian', 'Vietnamese',
];

const AreaFilter = ({ onSelectArea, selectedArea }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2 mt-4">
      <button
        onClick={() => onSelectArea(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${
          selectedArea === null
            ? 'bg-emerald-600 text-white shadow-md'
            : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700'
        }`}
      >
        <FaGlobeAmericas className="w-3.5 h-3.5" />
        All Cuisines
      </button>
      {VALID_AREAS.map((area) => (
        <button
          key={area}
          onClick={() => onSelectArea(area)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
            selectedArea === area
              ? 'bg-emerald-600 text-white shadow-md'
              : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700'
          }`}
        >
          {area}
        </button>
      ))}
    </div>
  );
};

export default AreaFilter;
