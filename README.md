# Recipe Finder App — Project Complete

Brief, responsive React app built with Vite that helps users discover recipes by category and area, view details, save favorites, and interact with a small chat helper.

## What’s Included

- Full UI built with React (JSX) and Tailwind-like utility classes.
- Client-side routing using `react-router-dom` with pages: Home, Recipe Details, Favorites, About.
- Context providers for Dark Mode, Favorites, and Recently Viewed items (`src/context/*`).
- Recipe fetch logic in `src/hooks/useFetchRecipes.js` and `src/services/recipeService.js`.
- Interactive components: search, filters, recipe cards, chatbot, and a fullscreen animated loading screen.

## Project Highlights (Completed)

- Implemented a fullscreen animated food loader that runs on page refresh and route changes: `src/components/FullScreenLoader.jsx`.
- Loader animations and keyframes added to `src/index.css` (steam rise + spoon swing).
- Loader integrated into the app via `src/App.jsx` (component `AppContent`) to show on initial load and on navigation.
- Persistence for favorites and recently viewed using React Context.

## File map (important files)

- `src/App.jsx` — app entry and route wrapper (`AppContent`) with loader integration
- `src/main.jsx` — React bootstrap
- `src/index.css` — global styles and loader animations
- `src/components/FullScreenLoader.jsx` — fullscreen SVG loader
- `src/components/Loader.jsx` — smaller inline loader used in lists
- `src/context/` — `DarkModeContext`, `FavoritesContext`, `RecentlyViewedContext`
- `src/hooks/useFetchRecipes.js` — recipe fetching hook
- `src/services/recipeService.js` — API request helpers

## How to Run

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open the address printed by Vite (typically `http://localhost:5173`).

## Customization Notes

- Change loader messages or timings in `src/App.jsx` (timeouts control how long the loader shows).
- Tune SVG animation timing or visuals in `src/index.css` (`steamRise`, `spoonSwing` keyframes and `.steam`/`.spoon` classes).
- To limit the loader to only show on full page refreshes (not client-side route changes), remove the `location`-based effect in `AppContent` in `src/App.jsx`.

## Next Steps (suggested)

- Run the app locally and verify the loader behavior across routes and refreshes.
- Add unit or integration tests for key components.
- Add deployment instructions (Vercel/Netlify) and a production build script.

---

If you want, I can run the dev server now and verify the loader visually, or commit these changes and create a small changelist.
