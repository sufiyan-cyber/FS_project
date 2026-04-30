const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// ─── GET /api/recipes?mood=happy ─────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { mood } = req.query;
    let query = {};

    if (mood && mood !== 'all') {
      query = { moodTags: { $in: [mood.toLowerCase()] } };
    }

    const recipes = await Recipe.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: recipes.length, data: recipes });
  } catch (error) {
    console.error('GET /api/recipes error:', error.message);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

// ─── GET /api/recipes/:id ─────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ success: false, message: 'Recipe not found' });
    }
    res.json({ success: true, data: recipe });
  } catch (error) {
    console.error('GET /api/recipes/:id error:', error.message);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

module.exports = router;
