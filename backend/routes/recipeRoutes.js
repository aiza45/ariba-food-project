const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Recipe = require('../models/Recipe');

// @route   GET /api/recipes
// @desc    Get all recipes (Public or User Specific? Let's make it all public for now, or just user's?)
//          Let's make it: Get All Public Recipes
// @access  Public
router.get('/', async (req, res) => {
    try {
        const recipes = await Recipe.find().sort({ createdAt: -1 }).populate('user', 'username');
        res.json(recipes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/recipes/myrecipes
// @desc    Get logged in user's recipes
// @access  Private
router.get('/myrecipes', auth, async (req, res) => {
    try {
        const recipes = await Recipe.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(recipes);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});


// @route   GET /api/recipes/:id
// @desc    Get single recipe
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id).populate('user', 'username');
        if (!recipe) {
            return res.status(404).json({ msg: 'Recipe not found' });
        }
        res.json(recipe);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Recipe not found' });
        }
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/recipes
// @desc    Add new recipe
// @access  Private
router.post('/', auth, async (req, res) => {
    const { title, ingredients, instructions, imageUrl, category, prepTime, cookTime } = req.body;

    if (!title || !ingredients || !instructions) {
        return res.status(400).json({ msg: 'Please enter all fields' });
    }

    try {
        const ingredientList = Array.isArray(ingredients)
            ? ingredients
            : ingredients.split(',').map(item => item.trim());

        const newRecipe = new Recipe({
            title,
            ingredients: ingredientList,
            instructions,
            imageUrl,
            category,
            prepTime,
            cookTime,
            user: req.user.id
        });

        const recipe = await newRecipe.save();
        res.json(recipe);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/recipes/:id
// @desc    Update recipe
// @access  Private
router.put('/:id', auth, async (req, res) => {
    const { title, ingredients, instructions, imageUrl, category, prepTime, cookTime } = req.body;

    const recipeFields = {};
    if (title) recipeFields.title = title;
    if (instructions) recipeFields.instructions = instructions;
    if (imageUrl) recipeFields.imageUrl = imageUrl;
    if (category) recipeFields.category = category;
    if (prepTime !== undefined) recipeFields.prepTime = prepTime;
    if (cookTime !== undefined) recipeFields.cookTime = cookTime;
    if (ingredients) {
        recipeFields.ingredients = Array.isArray(ingredients)
            ? ingredients
            : ingredients.split(',').map(item => item.trim());
    }

    try {
        let recipe = await Recipe.findById(req.params.id);

        if (!recipe) return res.status(404).json({ msg: 'Recipe not found' });

        // Check user
        if (recipe.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        recipe = await Recipe.findByIdAndUpdate(
            req.params.id,
            { $set: recipeFields },
            { new: true }
        );

        res.json(recipe);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE /api/recipes/:id
// @desc    Delete recipe
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) return res.status(404).json({ msg: 'Recipe not found' });

        // Check user
        if (recipe.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        await Recipe.deleteOne({ _id: req.params.id });

        res.json({ msg: 'Recipe removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
