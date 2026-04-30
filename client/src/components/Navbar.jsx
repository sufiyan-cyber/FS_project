import { motion } from 'framer-motion';
import { Moon, Sun, ChefHat, ArrowLeft } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const moodColors = {
  happy: 'from-yellow-400 to-orange-400',
  stressed: 'from-teal-400 to-cyan-500',
  lazy: 'from-purple-400 to-violet-500',
  energetic: 'from-pink-400 to-red-500',
};

const moodEmoji = { happy: '😄', stressed: '😮‍💨', lazy: '😴', energetic: '⚡' };

export default function Navbar({ onBack, currentMood }) {
  const { isDark, toggle } = useTheme();

  return (
    <nav
      className="sticky top-0 z-50 px-6 py-4 backdrop-blur-xl border-b"
      style={{ borderColor: 'var(--border)', background: isDark ? 'rgba(15,23,42,0.85)' : 'rgba(255,255,255,0.85)' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-3">
          {onBack ? (
            <motion.button
              onClick={onBack}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-colors"
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
            >
              <ArrowLeft size={16} />
              Back
            </motion.button>
          ) : null}

          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center shadow-lg">
              <ChefHat size={18} className="text-white" />
            </div>
            <span className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Mood<span className="text-orange-400">Bites</span>
            </span>
          </motion.div>
        </div>

        {/* Centre badge */}
        {currentMood && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full text-white text-sm font-semibold bg-gradient-to-r ${moodColors[currentMood]} shadow-md`}
          >
            <span>{moodEmoji[currentMood]}</span>
            <span className="capitalize">{currentMood} Mood</span>
          </motion.div>
        )}

        {/* Right */}
        <motion.button
          onClick={toggle}
          whileHover={{ scale: 1.1, rotate: 15 }}
          whileTap={{ scale: 0.9 }}
          className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
          style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
          aria-label="Toggle dark mode"
        >
          {isDark ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} />}
        </motion.button>
      </div>
    </nav>
  );
}
