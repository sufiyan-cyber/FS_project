import { motion } from 'framer-motion';
import { Clock, Tag } from 'lucide-react';

const moodGradients = {
  happy: 'from-yellow-400 to-orange-400',
  stressed: 'from-teal-400 to-cyan-500',
  lazy: 'from-purple-400 to-violet-500',
  energetic: 'from-pink-400 to-red-500',
};

const fallbackImages = {
  happy: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600&q=80',
  stressed: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80',
  lazy: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80',
  energetic: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',
};

export default function RecipeCard({ recipe, onOpen, index }) {
  const primaryMood = recipe.moodTags?.[0] || 'happy';
  const gradient = moodGradients[primaryMood] || moodGradients.happy;

  const handleImgError = (e) => {
    e.target.src = fallbackImages[primaryMood] || fallbackImages.happy;
  };

  return (
    <motion.article
      className="recipe-card group"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      onClick={() => onOpen(recipe)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(recipe)}
      aria-label={`View recipe: ${recipe.title}`}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={recipe.imageUrl}
          alt={recipe.title}
          onError={handleImgError}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent`} />

        {/* Prep time badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-xs font-semibold">
          <Clock size={11} />
          {recipe.prepTime}
        </div>

        {/* Mood tags */}
        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
          {recipe.moodTags.map((tag) => (
            <span
              key={tag}
              className={`px-2 py-0.5 rounded-full text-white text-[10px] font-bold uppercase tracking-wide bg-gradient-to-r ${moodGradients[tag] || gradient}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <h3
          className="font-display font-bold text-lg mb-2 line-clamp-1 leading-snug"
          style={{ color: 'var(--text-primary)' }}
        >
          {recipe.title}
        </h3>
        <p className="text-sm line-clamp-2 leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
          {recipe.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <Tag size={12} />
            <span>{recipe.ingredients?.length || 0} ingredients</span>
          </div>

          <motion.div
            whileHover={{ x: 3 }}
            className={`text-xs font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent flex items-center gap-1`}
          >
            View Recipe →
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}
