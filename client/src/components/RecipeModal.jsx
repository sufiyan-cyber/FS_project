import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, CheckCircle, Circle, ChefHat, Tag } from 'lucide-react';

const moodGradients = {
  happy: 'from-yellow-400 to-orange-400',
  stressed: 'from-teal-400 to-cyan-500',
  lazy: 'from-purple-400 to-violet-500',
  energetic: 'from-pink-400 to-red-500',
};

const fallbackImages = {
  happy: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=800&q=80',
  stressed: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80',
  lazy: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80',
  energetic: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
};

export default function RecipeModal({ recipe, onClose }) {
  const [checkedIngredients, setCheckedIngredients] = useState({});
  const primaryMood = recipe.moodTags?.[0] || 'happy';
  const gradient = moodGradients[primaryMood] || moodGradients.happy;

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const toggleIngredient = (i) =>
    setCheckedIngredients((prev) => ({ ...prev, [i]: !prev[i] }));

  const handleImgError = (e) => {
    e.target.src = fallbackImages[primaryMood] || fallbackImages.happy;
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal panel */}
      <motion.div
        className="relative w-full sm:max-w-3xl max-h-[95dvh] rounded-t-3xl sm:rounded-3xl overflow-hidden flex flex-col"
        style={{ background: 'var(--card-bg)' }}
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 32 }}
      >
        {/* Hero image */}
        <div className="relative h-56 sm:h-72 flex-shrink-0 overflow-hidden">
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            onError={handleImgError}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Close button */}
          <motion.button
            onClick={onClose}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white"
            aria-label="Close modal"
          >
            <X size={18} />
          </motion.button>

          {/* Title overlay */}
          <div className="absolute bottom-5 left-5 right-16">
            <div className="flex flex-wrap gap-1 mb-2">
              {recipe.moodTags.map((tag) => (
                <span
                  key={tag}
                  className={`px-2 py-0.5 rounded-full text-white text-[10px] font-bold uppercase tracking-wide bg-gradient-to-r ${moodGradients[tag] || gradient}`}
                >
                  {tag}
                </span>
              ))}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              {recipe.title}
            </h2>
            <div className="flex items-center gap-3 mt-2 text-white/80 text-sm">
              <span className="flex items-center gap-1"><Clock size={13} />{recipe.prepTime}</span>
              <span className="flex items-center gap-1"><Tag size={13} />{recipe.ingredients?.length} ingredients</span>
            </div>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Description */}
          {recipe.description && (
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {recipe.description}
            </p>
          )}

          {/* Ingredients */}
          <section>
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <ChefHat size={20} />
              Ingredients
              <span className="ml-auto text-sm font-normal" style={{ color: 'var(--text-secondary)' }}>
                {Object.values(checkedIngredients).filter(Boolean).length}/{recipe.ingredients?.length} checked
              </span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recipe.ingredients?.map((ing, i) => (
                <motion.button
                  key={i}
                  onClick={() => toggleIngredient(i)}
                  whileTap={{ scale: 0.97 }}
                  className="ingredient-item text-left w-full"
                >
                  <motion.div
                    animate={{ scale: checkedIngredients[i] ? [1, 1.3, 1] : 1 }}
                    className="flex-shrink-0 mt-0.5"
                  >
                    {checkedIngredients[i] ? (
                      <CheckCircle size={18} className="text-emerald-500" />
                    ) : (
                      <Circle size={18} style={{ color: 'var(--text-secondary)' }} />
                    )}
                  </motion.div>
                  <span
                    className={`text-sm leading-snug transition-all ${checkedIngredients[i] ? 'line-through opacity-50' : ''}`}
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {ing}
                  </span>
                </motion.button>
              ))}
            </div>
          </section>

          {/* Steps */}
          <section>
            <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              📋 Instructions
            </h3>
            <ol className="space-y-4">
              {recipe.steps?.map((step, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-4"
                >
                  <div
                    className={`flex-shrink-0 w-8 h-8 rounded-xl text-white text-sm font-bold flex items-center justify-center bg-gradient-to-br ${gradient} shadow-md`}
                  >
                    {i + 1}
                  </div>
                  <p className="text-sm leading-relaxed pt-1.5" style={{ color: 'var(--text-primary)' }}>
                    {step}
                  </p>
                </motion.li>
              ))}
            </ol>
          </section>

          {/* Bottom padding */}
          <div className="h-4" />
        </div>
      </motion.div>
    </motion.div>
  );
}
