import { useEffect } from 'react';

const FullScreenLoader = ({ visible = true, message = 'Loading...' }) => {
  useEffect(() => {
    // prevent body scroll while loading
    if (visible) document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white dark:bg-slate-900/90">
      <div className="flex flex-col items-center">
        <div className="w-36 h-36">
          <svg viewBox="0 0 120 120" className="w-full h-full">
            {/* bowl */}
            <g transform="translate(10,30)">
              <ellipse cx="50" cy="50" rx="48" ry="18" fill="#FFEDD5" stroke="#FB923C" strokeWidth="3" />
              <path d="M4 48 C20 68, 80 68, 96 48 L92 54 C80 72, 20 72, 8 54 Z" fill="#fff3e0" opacity="0.9" />
              {/* spoon */}
              <g className="spoon" transform="translate(70,18)">
                <rect x="0" y="30" width="6" height="36" rx="3" fill="#cbd5e1" />
                <ellipse cx="3" cy="18" rx="10" ry="8" fill="#f97316" />
              </g>
            </g>

            {/* steam */}
            <g className="steam" transform="translate(46,8)">
              <path d="M6 24 C6 8, 22 8, 22 24" stroke="#fef3c7" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M18 24 C18 12, 34 12, 34 24" stroke="#fde68a" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M30 24 C30 6, 46 6, 46 24" stroke="#fef08a" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
          </svg>
        </div>

        <p className="mt-4 text-gray-600 dark:text-gray-300 font-medium">{message}</p>
      </div>
    </div>
  );
};

export default FullScreenLoader;
