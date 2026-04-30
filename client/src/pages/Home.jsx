import { motion } from 'framer-motion';
import MoodSelector from '../components/MoodSelector';
import { Sparkles } from 'lucide-react';

export default function Home({ onMoodSelect }) {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      {/* Hero */}
      <div className="text-center mb-14">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 border"
          style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)', borderColor: 'var(--border)' }}
        >
          <Sparkles size={14} className="text-yellow-500" />
          Your mood, your meal
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-none mb-5 text-balance"
          style={{ color: 'var(--text-primary)' }}
        >
          Cook How{' '}
          <span className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
            You Feel
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg max-w-xl mx-auto leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          Select your vibe below and discover handpicked recipes perfectly matched
          to your current emotional state — from happy feasts to lazy comfort food.
        </motion.p>
      </div>

      {/* Mood Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2
          className="font-display font-bold text-sm uppercase tracking-widest mb-5 text-center"
          style={{ color: 'var(--text-secondary)' }}
        >
          How are you feeling right now?
        </h2>
        <MoodSelector onMoodSelect={onMoodSelect} />
      </motion.div>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center text-xs mt-12"
        style={{ color: 'var(--text-secondary)' }}
      >
        16 handcrafted recipes across 4 moods • No sign-up required
      </motion.p>
    </main>
  );
}
