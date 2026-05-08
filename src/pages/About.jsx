import { FaUtensils, FaSearch, FaHeart, FaMoon, FaCode, FaRocket, FaShieldAlt, FaMobile, FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaBriefcase, FaLayerGroup, FaStar, FaFilter, FaInfoCircle, FaCogs, FaUser, FaChartBar, FaBullseye } from 'react-icons/fa';
import { SiReact, SiTailwindcss, SiVite, SiJavascript } from 'react-icons/si';
import PageTour from '../components/PageTour';
import developerProfile from '../assets/developer-profile.png';


const ABOUT_TOUR_STEPS = [
  {
    id: 'about-welcome',
    title: 'About This App',
    description: 'Learn about the mission, features, and the developer behind Recipe Finder. Explore what makes this app special.',
    target: null,
    position: 'center',
    icon: FaInfoCircle,
  },
  {
    id: 'mission',
    title: 'Our Mission',
    description: 'Recipe Finder aims to make cooking accessible and enjoyable for everyone, from beginners to experienced chefs.',
    target: '[data-tour="mission"]',
    position: 'bottom',
    icon: FaBullseye,
  },
  {
    id: 'how-it-works',
    title: 'How It Works',
    description: 'Three simple steps: Search or browse recipes, explore full details, then save and share your favorites.',
    target: '[data-tour="how-it-works"]',
    position: 'bottom',
    icon: FaCogs,
  },
  {
    id: 'features',
    title: 'Features Overview',
    description: 'Smart search, advanced filtering, favorites, dark mode, responsive design, and reliable recipe data from TheMealDB API.',
    target: '[data-tour="features"]',
    position: 'left',
    icon: FaStar,
  },
  {
    id: 'tech-stack',
    title: 'Tech Stack',
    description: 'Built with React, Tailwind CSS, Vite, and JavaScript for a fast, modern, and responsive experience.',
    target: '[data-tour="tech-stack"]',
    position: 'top',
    icon: FaCode,
  },
  {
    id: 'developer',
    title: 'Meet the Developer',
    description: 'Recipe Finder was built by Sivanadarajah Sajeepan, a Full Stack Software Engineer. Connect through LinkedIn, GitHub, or the portfolio site.',
    target: '[data-tour="developer"]',
    position: 'right',
    icon: FaUser,
  },
  {
    id: 'stats',
    title: 'App Stats',
    description: 'Over 2,000 recipes available across 14 cuisines, completely free, with a fully responsive design for all devices.',
    target: '[data-tour="stats"]',
    position: 'top',
    icon: FaChartBar,
  },
];

const About = () => {
  const features = [
    { icon: FaSearch, title: 'Smart Search', description: 'Search recipes by name or ingredient with real-time results and debounced input for optimal performance.' },
    { icon: FaFilter, title: 'Advanced Filtering', description: 'Filter by category, cuisine, or dietary preferences. Discover recipes from around the world.' },
    { icon: FaHeart, title: 'Save Favorites', description: 'Bookmark your favorite recipes with local storage persistence. Access them anytime from the Favorites page.' },
    { icon: FaMoon, title: 'Dark Mode', description: 'Toggle between light and dark themes. Your preference is saved automatically for future visits.' },
    { icon: FaMobile, title: 'Fully Responsive', description: 'Enjoy a seamless experience on any device, from mobile phones to large desktop screens.' },
    { icon: FaShieldAlt, title: 'Reliable Data', description: 'Powered by TheMealDB API, providing verified recipes with complete ingredients and instructions.' },
  ];

  const techStack = [
    { icon: SiReact, name: 'React', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { icon: SiTailwindcss, name: 'Tailwind CSS', color: 'text-cyan-500', bg: 'bg-cyan-50 dark:bg-cyan-900/20' },
    { icon: SiVite, name: 'Vite', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { icon: SiJavascript, name: 'JavaScript', color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
  ];

  const steps = [
    { number: '01', icon: FaSearch, title: 'Search or Browse', description: 'Use the search bar to find recipes by name or ingredient, or browse by category and cuisine.' },
    { number: '02', icon: FaLayerGroup, title: 'Explore Recipes', description: 'Click on any recipe card to view detailed ingredients, step-by-step instructions, and cooking tips.' },
    { number: '03', icon: FaHeart, title: 'Save & Share', description: 'Heart the recipes you love to save them, adjust serving sizes, share with friends, or print for later.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-2xl mb-6">
            <FaUtensils className="w-8 h-8" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Recipe Finder
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A modern, responsive web application designed to help you discover and save delicious recipes from around the world.
          </p>
        </div>

        {/* Mission Section */}
        <section data-tour="mission" className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl">
              <FaRocket className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Our Mission</h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Recipe Finder was built to make cooking accessible and enjoyable for everyone. Whether you're a beginner looking for simple meals or an experienced chef seeking inspiration, our app provides a curated collection of recipes with clear, easy-to-follow instructions. We believe that great food starts with great recipes, and we're here to help you find them.
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section data-tour="how-it-works" className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                <span className="absolute -top-4 -left-2 text-6xl font-black text-orange-100 dark:text-orange-900/30">
                  {step.number}
                </span>
                <div className="relative">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl flex items-center justify-center mb-4">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section data-tour="features" className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section data-tour="tech-stack" className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Built With
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 p-4 rounded-xl ${tech.bg} border border-slate-200 dark:border-slate-700`}
              >
                <tech.icon className={`w-6 h-6 ${tech.color}`} />
                <span className="font-semibold text-gray-900 dark:text-white">{tech.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Developer Section */}
        <section data-tour="developer" className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
          <div className="p-6 md:p-8">
            <h2 className="text-2xl font-bold flex items-center gap-3 mb-6">
              <span className="text-indigo-500"><FaCode className="w-6 h-6" /></span>
              Developer
            </h2>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-shrink-0">
                <div className="w-48 h-48 rounded-full overflow-hidden bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  {developerProfile ? (
                      <img
                        src={developerProfile}
                        alt="Sivanadarajah Sajeepan - Developer Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-white text-6xl font-bold">SS</div>
                    )}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2">Sivanadarajah Sajeepan</h3>
                <p className="text-indigo-600 dark:text-indigo-400 font-semibold mb-1">Software Engineer</p>
                <p className="text-slate-500 dark:text-slate-400 mb-4">Full Stack Developer</p>
                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                  Sajeepan is a passionate full stack developer with expertise in building modern web applications.
                  With a strong background in JavaScript, React, and Node.js, Sajeepan is dedicated to creating seamless
                  user experiences and efficient code. When not coding, Sajeepan enjoys hiking and exploring new technologies.
                </p>
                <div className="space-y-2 mb-6">
                  <p className="flex items-center gap-3 text-sm">
                    <span className="text-indigo-500 w-5"><FaEnvelope className="w-4 h-4" /></span>
                    <span className="text-slate-600 dark:text-slate-300">Sajeepan634@gmail.com</span>
                  </p>
                  <p className="flex items-center gap-3 text-sm">
                    <span className="text-indigo-500 w-5"><FaPhone className="w-4 h-4" /></span>
                    <span className="text-slate-600 dark:text-slate-300">+94783566823</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.linkedin.com/in/sivanadaraja-sajeepan/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm font-medium"
                  >
                    <FaLinkedin className="w-4 h-4" /> LinkedIn
                  </a>
                  <a
                    href="https://github.com/Sajee119"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-lg transition text-sm font-medium"
                  >
                    <FaGithub className="w-4 h-4" /> GitHub
                  </a>
                  <a
                    href="https://x.com/SSajeepan3492"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-black hover:bg-gray-800 text-white rounded-lg transition text-sm font-medium"
                  >
                    <FaTwitter className="w-4 h-4" /> X
                  </a>
                  <a
                    href="mailto:Sajeepan634@gmail.com"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition text-sm font-medium"
                  >
                    <FaEnvelope className="w-4 h-4" /> Email
                  </a>
                  <a
                    href="https://sajeepan-portfolio.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition text-sm font-medium"
                  >
                    <FaBriefcase className="w-4 h-4" /> Portfolio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section data-tour="stats" className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">2,000+</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Recipes Available</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">14</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Cuisines</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">100%</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Free to Use</div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-1">
              <FaMobile className="w-8 h-8 inline" />
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Responsive Design</div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl p-12 text-white">
          <FaStar className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">Ready to Start Cooking?</h2>
          <p className="text-lg opacity-90 mb-6 max-w-xl mx-auto">
            Explore thousands of recipes from around the world. Search, save, and cook your favorite dishes today.
          </p>
          <a
            href="/"
            className="inline-block px-8 py-3 bg-white text-orange-600 font-semibold rounded-xl hover:bg-orange-50 transition-colors shadow-lg"
          >
            Browse Recipes
          </a>
        </section>
      </div>

      <PageTour steps={ABOUT_TOUR_STEPS} storageKey="recipe-about-tour" />
    </div>
  );
};

export default About;
