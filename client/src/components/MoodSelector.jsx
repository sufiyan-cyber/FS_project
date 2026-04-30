import { motion } from 'framer-motion';

const moods = [
  {
    id: 'happy',
    label: 'Happy',
    emoji: '😄',
    tagline: 'Celebrate the good vibes',
    gradient: 'from-yellow-300 via-orange-300 to-pink-300',
    darkGradient: 'from-yellow-500 via-orange-500 to-pink-500',
    glow: 'shadow-yellow-300/50',
    bg: '#FFF7ED',
    textColor: '#92400E',
  },
  {
    id: 'stressed',
    label: 'Stressed',
    emoji: '😮‍💨',
    tagline: 'Comfort food to the rescue',
    gradient: 'from-teal-300 via-cyan-300 to-sky-400',
    darkGradient: 'from-teal-500 via-cyan-500 to-sky-600',
    glow: 'shadow-teal-300/50',
    bg: '#F0FDFA',
    textColor: '#134E4A',
  },
  {
    id: 'lazy',
    label: 'Lazy',
    emoji: '😴',
    tagline: 'Minimal effort, maximum taste',
    gradient: 'from-purple-300 via-violet-300 to-indigo-400',
    darkGradient: 'from-purple-500 via-violet-500 to-indigo-600',
    glow: 'shadow-purple-300/50',
    bg: '#FAF5FF',
    textColor: '#4C1D95',
  },
  {
    id: 'energetic',
    label: 'Energetic',
    emoji: '⚡',
    tagline: 'Fuel your fire',
    gradient: 'from-rose-400 via-pink-400 to-fuchsia-500',
    darkGradient: 'from-rose-500 via-pink-500 to-fuchsia-600',
    glow: 'shadow-rose-400/50',
    bg: '#FFF1F2',
    textColor: '#881337',
  },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};

export default function MoodSelector({ onMoodSelect }) {
  return (
    <section className="w-full">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-2"
      >
        {moods.map((mood) => (
          <motion.button
            key={mood.id}
            variants={cardVariants}
            whileHover={{ scale: 1.04, y: -6 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onMoodSelect(mood.id)}
            className={`mood-card group p-8 text-left bg-gradient-to-br ${mood.gradient} shadow-2xl ${mood.glow}`}
            aria-label={`Select ${mood.label} mood`}
          >
            {/* Floating blobs */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-white/20 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-white/15 blur-3xl" />

            {/* Emoji */}
            <motion.div
              className="text-6xl mb-4 select-none"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, delay: moods.indexOf(mood) * 0.4 }}
            >
              {mood.emoji}
            </motion.div>

            {/* Text */}
            <h3 className="font-display text-3xl font-bold text-white drop-shadow-sm mb-1">
              {mood.label}
            </h3>
            <p className="text-white/80 text-sm font-medium">{mood.tagline}</p>

            {/* Arrow */}
            <div className="mt-6 flex items-center gap-1 text-white/70 text-xs font-semibold uppercase tracking-widest group-hover:gap-3 transition-all duration-300">
              <span>Explore recipes</span>
              <span className="text-lg">→</span>
            </div>

            {/* Shine overlay on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-white/10 via-white/5 to-transparent rounded-3xl" />
          </motion.button>
        ))}
      </motion.div>
    </section>
  );
}
