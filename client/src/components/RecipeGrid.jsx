import RecipeCard from './RecipeCard';
import { motion } from 'framer-motion';
import { UtensilsCrossed } from 'lucide-react';

export default function RecipeGrid({ recipes, onOpenRecipe, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden animate-pulse" style={{ background: 'var(--bg-secondary)' }}>
            <div className="h-52 w-full" style={{ background: 'var(--border)' }} />
            <div className="p-5 space-y-3">
              <div className="h-5 rounded-lg w-3/4" style={{ background: 'var(--border)' }} />
              <div className="h-3 rounded-lg w-full" style={{ background: 'var(--border)' }} />
              <div className="h-3 rounded-lg w-2/3" style={{ background: 'var(--border)' }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!recipes || recipes.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-24 gap-4"
      >
        <UtensilsCrossed size={48} style={{ color: 'var(--text-secondary)' }} />
        <p className="text-lg font-medium" style={{ color: 'var(--text-secondary)' }}>
          No recipes found for this mood yet.
        </p>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          Try running the seed script to populate the database.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {recipes.map((recipe, i) => (
        <RecipeCard
          key={recipe._id}
          recipe={recipe}
          onOpen={onOpenRecipe}
          index={i}
        />
      ))}
    </motion.div>
  );
}
