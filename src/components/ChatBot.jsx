import { useState, useCallback, useRef, useEffect } from 'react';
import {
  FaComments, FaTimes, FaPaperPlane, FaRobot, FaUser, FaCopy, FaCheck, FaTrash,
} from 'react-icons/fa';

const RESPONSES = {
  greeting: {
    patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings', 'sup', 'what\'s up', 'yo', 'hola'],
    responses: [
      'Hello! Welcome to Recipe Finder. How can I help you today?',
      'Hi there! I\'m your Recipe Finder assistant. Ask me anything about recipes, features, or how to use the app!',
      'Hey! Ready to find some amazing recipes? Let me know what you\'d like to know!',
      'Welcome! I\'m here to help you discover great recipes. What are you in the mood for?',
    ],
  },
  features: {
    patterns: ['features', 'what can', 'what does', 'capabilities', 'functionality', 'what can you do', 'app features'],
    responses: [
      'Recipe Finder offers several great features:\n\n• **Smart Search** - Find recipes by name or ingredient\n• **Category & Cuisine Filters** - Browse by type or country\n• **Favorites** - Save recipes for later access\n• **Dark Mode** - Easy on the eyes\n• **Fully Responsive** - Works on any device\n• **Detailed Recipes** - Ingredients, instructions, and videos\n• **Adjustable Servings** - Scale recipes to your needs\n• **Print & Share** - Print recipes or share with friends',
    ],
  },
  search: {
    patterns: ['search', 'find', 'look for', 'how to search', 'search by', 'find recipe'],
    responses: [
      'You can search for recipes in two ways:\n\n1. **By Recipe Name** - Type a dish name like "chicken curry" or "pasta"\n2. **By Ingredient** - Switch to ingredient mode and type what you have, like "chicken" or "tomatoes"\n\nJust use the search bar at the top of the home page. Results appear as you type!',
    ],
  },
  favorites: {
    patterns: ['favorite', 'save', 'bookmark', 'heart', 'saved recipes', 'my recipes', 'how to save'],
    responses: [
      'To save a recipe:\n\n1. Click the heart icon on any recipe card\n2. The icon turns red when saved\n3. Access all saved recipes from the "Favorites" link in the navbar\n4. Your favorites are saved in your browser, so they persist between visits!',
    ],
  },
  darkmode: {
    patterns: ['dark mode', 'dark theme', 'night mode', 'theme', 'change color', 'appearance'],
    responses: [
      'Toggle dark mode using the moon/sun icon in the top-right navbar. Your preference is automatically saved, so the app remembers your choice next time you visit!',
    ],
  },
  categories: {
    patterns: ['categories', 'category', 'types', 'cuisine', 'countries', 'browse', 'filter', 'filter by'],
    responses: [
      'You can filter recipes by:\n\n• **Categories** - Beef, Chicken, Dessert, Pasta, Seafood, and more\n• **Cuisines** - Italian, Mexican, Japanese, Indian, French, Chinese, and others\n\nUse the filter buttons below the search bar to browse recipes by your preference!',
    ],
  },
  ingredients: {
    patterns: ['ingredients', 'what do i need', 'what ingredients', 'shopping list', 'what to buy'],
    responses: [
      'Every recipe includes a complete ingredient list with measurements. On the recipe details page, you can:\n\n• View all ingredients with quantities\n• Adjust serving sizes to scale quantities\n• Print the ingredient list\n\nJust click any recipe card to see the full details!',
    ],
  },
  instructions: {
    patterns: ['instructions', 'steps', 'how to cook', 'how to make', 'recipe steps', 'cook', 'prepare', 'method'],
    responses: [
      'Each recipe has detailed step-by-step instructions:\n\n1. Click a recipe card to open details\n2. Scroll down to see numbered steps\n3. Follow along with clear, easy instructions\n4. Watch the linked YouTube video for visual guidance\n\nHappy cooking!',
    ],
  },
  servings: {
    patterns: ['servings', 'portion', 'scale', 'adjust', 'double', 'half', 'how many'],
    responses: [
      'On the recipe details page, you\'ll find a servings adjuster next to the ingredients:\n\n• Click "+" to increase servings\n• Click "-" to decrease servings\n\nAll ingredient quantities are automatically scaled based on the serving size you select!',
    ],
  },
  share: {
    patterns: ['share', 'send', 'send to', 'share recipe', 'share with', 'social'],
    responses: [
      'You can share recipes in two ways:\n\n1. **Share Button** - Click the share icon on the recipe page to copy the link or use your device\'s native share feature\n2. **Copy Link** - The URL is copied to your clipboard for easy pasting\n\nYou can also print the recipe using the print button!',
    ],
  },
  print: {
    patterns: ['print', 'printer', 'print recipe', 'paper copy'],
    responses: [
      'To print a recipe:\n\n1. Open the recipe details page\n2. Click the Print button\n3. Use your browser\'s print dialog to print or save as PDF\n\nThe print layout is optimized for clean, easy-to-read output!',
    ],
  },
  video: {
    patterns: ['video', 'watch', 'youtube', 'tutorial', 'cooking video'],
    responses: [
      'Many recipes include a YouTube cooking video! On the recipe details page, look for the "Watch Video" button (red YouTube icon). Click it to open the video tutorial in a new tab.',
    ],
  },
  recentlyviewed: {
    patterns: ['recent', 'recently viewed', 'history', 'last viewed', 'previous'],
    responses: [
      'Your recently viewed recipes appear on the home page when you haven\'t applied any filters. The app remembers your last 10 viewed recipes so you can quickly return to them!',
    ],
  },
  api: {
    patterns: ['api', 'data source', 'where from', 'database', 'source', 'themealdb'],
    responses: [
      'Recipe Finder uses TheMealDB API - a free, open database with over 2,000 recipes from around the world. It includes ingredients, instructions, categories, cuisines, and YouTube video links!',
    ],
  },
  developer: {
    patterns: ['developer', 'who made', 'who built', 'creator', 'author', 'about you', 'about developer', 'sajeepan'],
    responses: [
      'Recipe Finder was built by Sivanadarajah Sajeepan, a Full Stack Software Engineer.\n\n• Email: Sajeepan634@gmail.com\n• Phone: +94783566823\n• LinkedIn: linkedin.com/in/sivanadaraja-sajeepan\n• GitHub: github.com/Sajee119\n• X: @SSajeepan3492\n• Portfolio: sajeepan-portfolio.vercel.app',
    ],
  },
  tech: {
    patterns: ['tech stack', 'technology', 'built with', 'framework', 'what tech', 'technologies'],
    responses: [
      'Recipe Finder is built with:\n\n• **React** - UI library\n• **Tailwind CSS** - Styling\n• **Vite** - Build tool & dev server\n• **React Router** - Navigation\n• **React Icons** - Icon library\n• **TheMealDB API** - Recipe data',
    ],
  },
  help: {
    patterns: ['help', 'how to use', 'guide', 'tutorial', 'getting started', 'how does it work', 'how it works'],
    responses: [
      'Here\'s a quick guide to get started:\n\n1. **Search** - Type a recipe name or ingredient in the search bar\n2. **Filter** - Use category or cuisine buttons below the search\n3. **Browse** - Click any recipe card to see full details\n4. **Save** - Heart your favorites for quick access\n5. **Explore** - Check the About page for more info\n\nYou can also take the interactive tour by clicking the lightbulb button!',
    ],
  },
  thanks: {
    patterns: ['thanks', 'thank you', 'appreciate', 'great', 'awesome', 'perfect', 'wonderful', 'nice'],
    responses: [
      'You\'re welcome! Happy cooking! If you have more questions, just ask.',
      'Glad I could help! Enjoy exploring recipes.',
      'No problem at all! Let me know if you need anything else.',
    ],
  },
  goodbye: {
    patterns: ['bye', 'goodbye', 'see you', 'later', 'exit', 'close', 'quit'],
    responses: [
      'Goodbye! Happy cooking and enjoy your recipes!',
      'See you later! Don\'t forget to check out your saved favorites.',
      'Take care! Come back anytime you need recipe help.',
    ],
  },
  tour: {
    patterns: ['tour', 'walkthrough', 'guide me', 'show me around', 'demo'],
    responses: [
      'To start the interactive tour, click the "Take a Tour" button in the bottom-right corner of the screen. It will walk you through all the main features of the app step by step!',
    ],
  },
  random: {
    patterns: ['random', 'surprise', 'suggest', 'recommend', 'idea', 'what should i cook', 'i don\'t know'],
    responses: [
      'Great question! Try these approaches:\n\n1. Click "Recipe of the Day" on the home page for a random pick\n2. Browse by a category you haven\'t tried before\n3. Search by an ingredient you already have\n4. Check the "Recently Viewed" section if you\'ve browsed before\n\nOr just ask me for a specific type of cuisine and I\'ll help you find something!',
    ],
  },
  vegetarian: {
    patterns: ['vegetarian', 'veg', 'no meat', 'meatless', 'plant based', 'plant-based'],
    responses: [
      'Looking for vegetarian recipes? Try searching for specific vegetarian dishes like:\n\n• Pasta dishes\n• Salads\n• Vegetable stir-fry\n• Lentil soup\n• Cheese-based recipes\n\nYou can also filter by the "Vegetarian" category if available, or search by vegetable ingredients you have on hand!',
    ],
  },
  vegan: {
    patterns: ['vegan', 'no dairy', 'no animal', 'dairy free', 'plant only'],
    responses: [
      'For vegan recipes, try searching for:\n\n• Rice and bean dishes\n• Vegetable curries\n• Lentil dal\n• Tofu stir-fry\n• Veggie salads\n\nSearch by plant-based ingredients like "tofu," "lentils," or "chickpeas" to find great vegan options!',
    ],
  },
  glutenfree: {
    patterns: ['gluten free', 'gluten-free', 'celiac', 'no gluten', 'wheat free', 'wheat-free'],
    responses: [
      'For gluten-free options, look for recipes that naturally don\'t contain wheat:\n\n• Rice-based dishes\n• Potato recipes\n• Corn tortilla meals\n• Naturally gluten-free cuisines like many Indian and Mexican dishes\n\nAlways check the full ingredient list to be sure!',
    ],
  },
  mealprep: {
    patterns: ['meal prep', 'meal prep', 'batch cook', 'batch cooking', 'prepare ahead', 'prep ahead', 'weekly meals'],
    responses: [
      'Great for meal prep!\n\n• Recipes like stews, curries, and casseroles reheat well\n• Cook once, eat multiple times\n• Search for "chicken," "rice," or "pasta" dishes that store well\n• Check recipe details for any storage tips\n\nPro tip: Make a big batch on Sunday and you\'re set for the week!',
    ],
  },
  storage: {
    patterns: ['store', 'storage', 'fridge', 'freeze', 'leftover', 'keep', 'how long'],
    responses: [
      'General food storage tips:\n\n• **Fridge**: Most cooked meals last 3-4 days\n• **Freezer**: Many dishes last 2-3 months\n• **Soups & stews**: Actually taste better the next day!\n• **Rice**: Store in airtight container, good for 4-6 days\n\nAlways reheat thoroughly before eating leftovers!',
    ],
  },
  tips: {
    patterns: ['tips', 'advice', 'cooking tips', 'kitchen tips', 'best way', 'tricks', 'hack'],
    responses: [
      'Here are some essential cooking tips:\n\n• Read the full recipe before starting\n• Prep all ingredients before cooking (mise en place)\n• Taste as you go and adjust seasoning\n• Let meat rest before cutting\n• Use sharp knives - they\'re safer than dull ones\n• Clean as you cook to avoid a messy kitchen',
    ],
  },
  breakfast: {
    patterns: ['breakfast', 'morning', 'brunch', 'early meal', 'start the day'],
    responses: [
      'For breakfast ideas, try searching for:\n\n• Pancakes and waffles\n• Egg dishes (omelets, frittatas)\n• French toast\n• Breakfast burritos\n• Smoothie bowls\n\nYou can also browse by "Dessert" category for sweet breakfast options like pastries!',
    ],
  },
  lunch: {
    patterns: ['lunch', 'midday', 'noon meal', 'afternoon'],
    responses: [
      'Quick lunch ideas:\n\n• Sandwiches and wraps\n• Salads with protein\n• Soup and bread combos\n• Pasta salads\n• Leftovers from dinner (meal prep wins!)\n\nSearch for quick recipes that take under 30 minutes!',
    ],
  },
  dinner: {
    patterns: ['dinner', 'evening', 'supper', 'night meal', 'main course'],
    responses: [
      'For dinner inspiration:\n\n• Pasta dishes for comfort\n• Stir-fries for quick meals\n• Roasted meats for Sunday dinner\n• Curries for flavorful evenings\n• Grilled options for summer nights\n\nTry filtering by cuisine to discover something new!',
    ],
  },
  dessert: {
    patterns: ['dessert', 'sweet', 'cake', 'cookies', 'pastry', 'chocolate', 'treat'],
    responses: [
      'Satisfy your sweet tooth:\n\n• Browse the "Dessert" category\n• Search for "chocolate" or "cake"\n• Try "cookies" or "brownies" for easy bakes\n• Check "Pudding" or "Pie" for classics\n\nPro tip: Many dessert recipes include video tutorials - look for the YouTube button!',
    ],
  },
  quick: {
    patterns: ['quick', 'fast', 'easy', 'simple', 'under 30', '30 minutes', 'speedy', 'rapid'],
    responses: [
      'For quick and easy meals:\n\n• Stir-fries are ready in 15-20 minutes\n• Pasta dishes cook in under 30\n• Sandwiches and wraps are instant\n• One-pot meals minimize cleanup\n• Salads require zero cooking\n\nSearch for simple ingredients you already have for the fastest results!',
    ],
  },
  budget: {
    patterns: ['budget', 'cheap', 'affordable', 'inexpensive', 'low cost', 'save money', 'economical'],
    responses: [
      'Budget-friendly cooking tips:\n\n• Rice, beans, and lentils are cheap and filling\n• Seasonal vegetables cost less\n• Chicken is usually the most affordable meat\n• Cook in bulk to save time and money\n• Use leftovers creatively\n\nSearch by affordable ingredients like "rice," "beans," or "potatoes"!',
    ],
  },
  kids: {
    patterns: ['kids', 'children', 'family', 'family friendly', 'kid friendly', 'picky eater'],
    responses: [
      'Kid-friendly recipe ideas:\n\n• Pasta with simple sauces\n• Chicken nuggets or tenders\n• Pizza (homemade or topped)\n• Mac and cheese\n• Quesadillas\n• Smoothies for picky eaters\n\nSearch for "chicken" or "pasta" - kids usually love these!',
    ],
  },
  healthy: {
    patterns: ['healthy', 'healthy eating', 'nutrition', 'diet', 'low calorie', 'low fat', 'fit', 'fitness', 'weight loss'],
    responses: [
      'For healthier eating:\n\n• Search for grilled or baked recipes instead of fried\n• Load up on vegetable-based dishes\n• Look for lean proteins like chicken and fish\n• Salads with protein make great meals\n• Use herbs and spices instead of heavy sauces\n\nBrowse the "Seafood" or "Chicken" categories for lean options!',
    ],
  },
  spicy: {
    patterns: ['spicy', 'hot', 'spice', 'heat', 'pepper', 'chili', 'chilli', 'bold flavor'],
    responses: [
      'For spicy food lovers:\n\n• Indian curries are packed with spices\n• Mexican dishes with jalapenos and chili\n• Thai cuisine for heat and flavor\n• Search for "curry" or "spicy"\n• Browse "Indian" or "Thai" cuisine filters\n\nStart mild and work your way up if you\'re building tolerance!',
    ],
  },
  substitutions: {
    patterns: ['substitute', 'substitution', 'replace', 'alternative', 'swap', 'instead of'],
    responses: [
      'Common ingredient substitutions:\n\n• **Butter** -> Oil or applesauce (baking)\n• **Eggs** -> Flax egg (1 tbsp ground flax + 3 tbsp water)\n• **Milk** -> Oat, almond, or soy milk\n• **Flour** -> Almond or coconut flour (adjust ratios)\n• **Sugar** -> Honey or maple syrup (use less)\n• **Cream** -> Coconut milk\n\nLet me know what you need to substitute and I can suggest options!',
    ],
  },
  cooktime: {
    patterns: ['how long', 'cook time', 'cooking time', 'prep time', 'time to cook', 'duration'],
    responses: [
      'Cooking times vary by recipe type:\n\n• **Quick meals**: 15-30 minutes\n• **Pasta dishes**: 20-40 minutes\n• **Roasted meats**: 45-90 minutes\n• **Slow-cooked stews**: 1-3 hours\n• **Baked desserts**: 30-60 minutes\n\nCheck individual recipe details for exact times. Most recipes include step-by-step timing guidance!',
    ],
  },
  difficulty: {
    patterns: ['difficulty', 'hard', 'easy level', 'beginner', 'advanced', 'skill level', 'complex'],
    responses: [
      'Recipe difficulty levels:\n\n• **Beginner**: Salads, sandwiches, simple pasta\n• **Intermediate**: Curries, stir-fries, baked goods\n• **Advanced**: Souffles, layered cakes, complex sauces\n\nStart with simpler recipes and work your way up. The detailed instructions make even complex recipes approachable!',
    ],
  },
  popular: {
    patterns: ['popular', 'best', 'top', 'most liked', 'trending', 'famous', 'classic'],
    responses: [
      'Popular recipe categories:\n\n• **Chicken** - Versatile and loved worldwide\n• **Pasta** - Comfort food favorite\n• **Beef** - Hearty and satisfying\n• **Seafood** - Light and flavorful\n• **Desserts** - Always a hit!\n\nTry the "Recipe of the Day" on the home page for a featured popular pick!',
    ],
  },
  troubleshooting: {
    patterns: ['not working', 'error', 'issue', 'problem', 'bug', 'broken', 'does not work', 'can\'t'],
    responses: [
      'Having trouble? Here are some quick fixes:\n\n• **No search results?** Try different keywords or check spelling\n• **Page not loading?** Refresh the page or check your internet\n• **Favorites not saving?** Clear browser cache and try again\n• **Dark mode stuck?** Toggle it in the navbar\n\nIf the issue persists, the app relies on TheMealDB API which may occasionally be unavailable.',
    ],
  },
  password: {
    patterns: ['password', 'login', 'sign in', 'account', 'register', 'sign up'],
    responses: [
      'Recipe Finder doesn\'t require an account or login! All your favorites and preferences are stored locally in your browser. Just open the app and start exploring.',
    ],
  },
  cost: {
    patterns: ['cost', 'price', 'free', 'paid', 'subscription', 'pay', 'premium'],
    responses: [
      'Recipe Finder is 100% free to use! No subscriptions, no hidden fees, no premium tiers. Enjoy unlimited recipe searches, favorites, and all features at no cost.',
    ],
  },
  offline: {
    patterns: ['offline', 'no internet', 'without wifi', 'no connection', 'no wifi'],
    responses: [
      'Recipe Finder requires an internet connection since it fetches recipes from TheMealDB API in real-time. However, your saved favorites and recently viewed recipes are stored locally and can be accessed once you\'re back online!',
    ],
  },
  languages: {
    patterns: ['language', 'translate', 'english only', 'other languages', 'spanish', 'french'],
    responses: [
      'The app interface is currently in English. The recipes themselves come from a global database, so you\'ll find dishes from many cuisines and cultures. Recipe names and instructions are in English.',
    ],
  },
  mobile: {
    patterns: ['mobile', 'phone', 'phone app', 'android', 'ios', 'app store'],
    responses: [
      'Recipe Finder is a web app, so it works on any device with a browser - phones, tablets, and desktops. Just open it in your mobile browser. The design is fully responsive, so it looks great on any screen size!',
    ],
  },
};

const FALLBACK_RESPONSES = [
  'I\'m not sure about that, but I can help with:\n\n• Searching for recipes\n• Using features like favorites and filters\n• Recipe details and instructions\n• App navigation and settings\n\nTry asking about any of these topics!',
  'That\'s outside my current knowledge, but I\'m great at helping with recipe-related questions! Ask me about search, categories, favorites, or any feature of the app.',
  'I don\'t have an answer for that yet. Here\'s what I can help with: finding recipes, using filters, saving favorites, adjusting servings, and more. What would you like to know?',
  'Hmm, I\'m not sure about that one. But I can definitely help with cooking tips, recipe searches, app features, and more. What else can I assist you with?',
];

const ALL_SUGGESTIONS = [
  { label: 'How to search', query: 'How do I search for recipes?' },
  { label: 'Save favorites', query: 'How do I save favorites?' },
  { label: 'Features', query: 'What features are available?' },
  { label: 'Dark mode', query: 'How do I enable dark mode?' },
  { label: 'Browse cuisine', query: 'How to filter by cuisine?' },
  { label: 'Vegetarian', query: 'Any vegetarian recipes?' },
  { label: 'Quick meals', query: 'I need quick and easy recipes' },
  { label: 'Cooking tips', query: 'Give me some cooking tips' },
  { label: 'Meal prep', query: 'How to meal prep?' },
  { label: 'Healthy', query: 'Healthy recipe ideas' },
  { label: 'Desserts', query: 'Show me dessert recipes' },
  { label: 'Budget meals', query: 'Budget-friendly recipes' },
  { label: 'Kids meals', query: 'Kid-friendly recipes' },
  { label: 'Spicy food', query: 'I love spicy food' },
  { label: 'Substitutions', query: 'Common ingredient substitutions' },
  { label: 'Breakfast', query: 'Breakfast ideas' },
];

const STORAGE_KEY = 'recipe-chat-history';
const MAX_MESSAGES = 50;

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed.map((msg) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
      }
    } catch {
      // ignore
    }
    return [
      {
        id: 1,
        text: 'Hi! I\'m your Recipe Finder assistant. Ask me anything about recipes, features, or how to use the app!',
        sender: 'bot',
        timestamp: new Date(),
      },
    ];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [fallbackIndex, setFallbackIndex] = useState(0);
  const [copiedId, setCopiedId] = useState(null);
  const [suggestionPage, setSuggestionPage] = useState(0);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const SUGGESTIONS_PER_PAGE = 5;
  const totalPages = Math.ceil(ALL_SUGGESTIONS.length / SUGGESTIONS_PER_PAGE);
  const currentSuggestions = ALL_SUGGESTIONS.slice(
    suggestionPage * SUGGESTIONS_PER_PAGE,
    (suggestionPage + 1) * SUGGESTIONS_PER_PAGE
  );

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    try {
      const toStore = messages.slice(-MAX_MESSAGES).map((msg) => ({
        ...msg,
        timestamp: msg.timestamp.toISOString(),
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  const findResponse = useCallback((userMessage) => {
    const lowerMessage = userMessage.toLowerCase();

    for (const [, data] of Object.entries(RESPONSES)) {
      for (const pattern of data.patterns) {
        if (lowerMessage.includes(pattern)) {
          const responses = data.responses;
          return responses[Math.floor(Math.random() * responses.length)];
        }
      }
    }

    const fallback = FALLBACK_RESPONSES[fallbackIndex % FALLBACK_RESPONSES.length];
    setFallbackIndex((prev) => prev + 1);
    return fallback;
  }, [fallbackIndex]);

  const addBotMessage = useCallback((text) => {
    const botMsg = {
      id: Date.now() + 1,
      text,
      sender: 'bot',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev.slice(-(MAX_MESSAGES - 1)), botMsg]);
    setIsTyping(false);
  }, []);

  const sendMessage = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = {
      id: Date.now(),
      text: trimmed,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev.slice(-(MAX_MESSAGES - 1)), userMsg]);
    setInput('');
    setIsTyping(true);

    const delay = 400 + Math.random() * 800;
    setTimeout(() => {
      const responseText = findResponse(trimmed);
      addBotMessage(responseText);
    }, delay);
  }, [input, findResponse, addBotMessage]);

  const handleSuggestion = useCallback((query) => {
    const userMsg = {
      id: Date.now(),
      text: query,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev.slice(-(MAX_MESSAGES - 1)), userMsg]);
    setInput('');
    setIsTyping(true);

    const delay = 400 + Math.random() * 800;
    setTimeout(() => {
      const responseText = findResponse(query);
      addBotMessage(responseText);
    }, delay);
  }, [findResponse, addBotMessage]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }, [sendMessage]);

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([
      {
        id: Date.now(),
        text: 'Chat cleared! How can I help you today?',
        sender: 'bot',
        timestamp: new Date(),
      },
    ]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const copyMessage = useCallback((text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatMessage = (text) => {
    const lines = text.split('\n');
    return lines.map((line, i) => {
      let formatted = line;
      formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
      return (
        <span key={i}>
          <span dangerouslySetInnerHTML={{ __html: formatted }} />
          {i < lines.length - 1 && <br />}
        </span>
      );
    });
  };

  const showSuggestions = messages.length <= 4;

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div className={`fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 ${isOpen ? 'z-50' : ''}`}>
        {isOpen && (
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-80 sm:w-96 overflow-hidden animate-fadeIn flex flex-col" style={{ maxHeight: '34rem' }}>
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-600 to-amber-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <FaRobot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Recipe Assistant</h3>
                  <p className="text-xs text-white/80">Online - Ready to help</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={clearChat}
                  className="p-2 rounded-lg hover:bg-white/20 text-white transition-colors"
                  aria-label="Clear chat"
                  title="Clear chat"
                >
                  <FaTrash className="w-4 h-4" />
                </button>
                <button
                  onClick={toggleChat}
                  className="p-2 rounded-lg hover:bg-white/20 text-white transition-colors"
                  aria-label="Close chat"
                >
                  <FaTimes className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ minHeight: '18rem', maxHeight: '22rem' }}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full flex items-center justify-center flex-shrink-0 mt-6">
                      <FaRobot className="w-3.5 h-3.5" />
                    </div>
                  )}
                  <div className={`max-w-[75%] ${msg.sender === 'user' ? 'order-1' : ''}`}>
                    <div className="group relative">
                      <div
                        className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-orange-600 text-white rounded-br-md'
                            : 'bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white rounded-bl-md'
                        }`}
                      >
                        {formatMessage(msg.text)}
                      </div>
                      {msg.sender === 'bot' && (
                        <button
                          onClick={() => copyMessage(msg.text, msg.id)}
                          className="absolute -right-7 top-1 p-1.5 rounded-md bg-gray-200 dark:bg-slate-600 text-gray-500 dark:text-gray-300 opacity-0 group-hover:opacity-100 hover:bg-gray-300 dark:hover:bg-slate-500 transition-all"
                          aria-label="Copy message"
                          title="Copy to clipboard"
                        >
                          {copiedId === msg.id ? (
                            <FaCheck className="w-3 h-3 text-green-500" />
                          ) : (
                            <FaCopy className="w-3 h-3" />
                          )}
                        </button>
                      )}
                    </div>
                    <p className={`text-xs text-gray-400 mt-1 ${msg.sender === 'user' ? 'text-right' : ''}`}>
                      {formatTime(msg.timestamp)}
                    </p>
                  </div>
                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 bg-orange-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                      <FaUser className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 justify-start">
                  <div className="w-7 h-7 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                    <FaRobot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-gray-100 dark:bg-slate-700 px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {showSuggestions && (
              <div className="px-4 pb-2 border-t border-slate-100 dark:border-slate-700 pt-3">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Quick Questions</p>
                  {totalPages > 1 && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => setSuggestionPage((p) => Math.max(0, p - 1))}
                        disabled={suggestionPage === 0}
                        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-700 disabled:opacity-30 text-gray-400"
                        aria-label="Previous suggestions"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                      </button>
                      <button
                        onClick={() => setSuggestionPage((p) => Math.min(totalPages - 1, p + 1))}
                        disabled={suggestionPage === totalPages - 1}
                        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-slate-700 disabled:opacity-30 text-gray-400"
                        aria-label="Next suggestions"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentSuggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestion(s.query)}
                      className="px-3 py-1.5 bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 text-xs rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors font-medium"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2.5 bg-gray-100 dark:bg-slate-700 text-gray-900 dark:text-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 placeholder-gray-400"
                />
                <button
                  onClick={sendMessage}
                  disabled={!input.trim()}
                  className="p-2.5 bg-orange-600 hover:bg-orange-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-colors"
                  aria-label="Send message"
                >
                  <FaPaperPlane className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toggle Button */}
        <button
          onClick={toggleChat}
          className={`flex items-center gap-2 px-5 py-3 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all ${
            isOpen ? 'scale-90 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
          }`}
          aria-label="Open chat"
        >
          <FaComments className="w-5 h-5" />
          <span>Chat</span>
        </button>
      </div>
    </>
  );
};

export default ChatBot;
