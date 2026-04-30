import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';
import RecipeGrid from '../components/RecipeGrid';

const moodConfig = {
  happy: {
    emoji: '😄',
    headline: 'Happy & Celebratory',
    sub: 'Bright, joyful dishes that match your sunny energy.',
    gradient: 'from-yellow-400 to-orange-400',
    pill: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  },
  stressed: {
    emoji: '😮‍💨',
    headline: 'Stressed & Overwhelmed',
    sub: 'Warming, soothing recipes to melt the tension away.',
    gradient: 'from-teal-400 to-cyan-500',
    pill: 'bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300',
  },
  lazy: {
    emoji: '😴',
    headline: 'Lazy & Chill',
    sub: 'Minimal effort, maximum comfort. You\'ve earned the rest.',
    gradient: 'from-purple-400 to-violet-500',
    pill: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  },
  energetic: {
    emoji: '⚡',
    headline: 'Energetic & Fired Up',
    sub: 'High-performance, nutrient-dense meals to sustain your power.',
    gradient: 'from-pink-400 to-red-500',
    pill: 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300',
  },
};

export default function RecipeFeed({ mood, onOpenRecipe }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const config = moodConfig[mood] || moodConfig.happy;

  const fetchRecipes = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/api/recipes?mood=${mood}`);
      setRecipes(data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to connect to the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mood]);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <motion.div
        className="mb-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-3 ${config.pill}`}>
              <span>{config.emoji}</span>
              <span className="capitalize">{mood} Mode</span>
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl" style={{ color: 'var(--text-primary)' }}>
              {config.headline}
            </h1>
            <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
              {config.sub}
            </p>
          </div>

          {!loading && !error && (
            <div
              className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
            >
              {recipes.length} recipe{recipes.length !== 1 ? 's' : ''} found
            </div>
          )}
        </div>

        {/* Gradient bar */}
        <div className={`mt-4 h-1 w-24 rounded-full bg-gradient-to-r ${config.gradient}`} />
      </motion.div>

      {/* Error state */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 gap-4 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
            <AlertCircle size={28} className="text-red-500" />
          </div>
          <p className="font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
            Oops! Something went wrong.
          </p>
          <p className="text-sm max-w-md" style={{ color: 'var(--text-secondary)' }}>
            {error}
          </p>
          <motion.button
            onClick={fetchRecipes}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500 text-white font-semibold text-sm"
          >
            <RefreshCw size={15} />
            Try Again
          </motion.button>
        </motion.div>
      )}

      {/* Recipe grid */}
      {!error && (
        <RecipeGrid recipes={recipes} onOpenRecipe={onOpenRecipe} loading={loading} />
      )}
    </main>
  );
}
