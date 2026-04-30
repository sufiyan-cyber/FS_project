import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RecipeFeed from './pages/RecipeFeed';
import RecipeModal from './components/RecipeModal';

export default function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleMoodSelect = (mood) => setSelectedMood(mood);
  const handleBack = () => setSelectedMood(null);
  const handleOpenRecipe = (recipe) => setSelectedRecipe(recipe);
  const handleCloseRecipe = () => setSelectedRecipe(null);

  return (
    <div className="min-h-screen transition-colors duration-300" style={{ background: 'var(--bg-primary)' }}>
      <Navbar onBack={selectedMood ? handleBack : null} currentMood={selectedMood} />

      <AnimatePresence mode="wait">
        {!selectedMood ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Home onMoodSelect={handleMoodSelect} />
          </motion.div>
        ) : (
          <motion.div
            key="feed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.35 }}
          >
            <RecipeFeed mood={selectedMood} onOpenRecipe={handleOpenRecipe} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedRecipe && (
          <RecipeModal recipe={selectedRecipe} onClose={handleCloseRecipe} />
        )}
      </AnimatePresence>
    </div>
  );
}
