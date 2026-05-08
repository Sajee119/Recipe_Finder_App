import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { DarkModeProvider } from './context/DarkModeContext';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext';
import Navbar from './components/Navbar';
import ChatBot from './components/ChatBot';
import FullScreenLoader from './components/FullScreenLoader';
import Home from './pages/Home';
import RecipeDetails from './pages/RecipeDetails';
import Favorites from './pages/Favorites';
import About from './pages/About';
import { useEffect, useRef, useState } from 'react';

function App() {
  return (
    <DarkModeProvider>
      <RecentlyViewedProvider>
        <FavoritesProvider>
          <Router>
            <AppContent />
          </Router>
        </FavoritesProvider>
      </RecentlyViewedProvider>
    </DarkModeProvider>
  );
}

function AppContent() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const firstRef = useRef(true);

  useEffect(() => {
    // show loader on initial load longer, and briefly on subsequent route changes
    if (firstRef.current) {
      const t = setTimeout(() => { setLoading(false); firstRef.current = false; }, 900);
      return () => clearTimeout(t);
    }
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [location]);

  return (
    <>
      <FullScreenLoader visible={loading} message={firstRef.current ? 'Preparing the kitchen...' : 'Loading...'} />
      <div className={`min-h-screen bg-gray-50 dark:bg-slate-950 transition-colors ${loading ? 'pointer-events-none select-none opacity-60' : ''}`}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/about" element={<About />} />
        </Routes>
        <ChatBot />
      </div>
    </>
  );
}

export default App;
