const mongoose = require('mongoose');

const RecipeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    prepTime: { type: String },
    ingredients: [{ type: String }],
    steps: [{ type: String }],
    moodTags: [{ type: String, lowercase: true }],
    imageUrl: { type: String },
  },
  { timestamps: true }
);

// Index for fast mood-based filtering
RecipeSchema.index({ moodTags: 1 });

module.exports = mongoose.model('Recipe', RecipeSchema);
