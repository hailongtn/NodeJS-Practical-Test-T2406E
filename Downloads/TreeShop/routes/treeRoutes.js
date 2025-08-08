const express = require('express');
const router = express.Router();
const Tree = require('../models/Tree');

// Home - show all trees and form
router.get('/', async (req, res) => {
    try {
        const trees = await Tree.find().lean();
        res.render('pages/treeshop', { trees, error: null });
    } catch (err) {
        res.render('pages/treeshop', { trees: [], error: 'Error fetching trees' });
    }
});

// Add tree (from form)
router.post('/add', async (req, res) => {
    const { treename, description, image } = req.body;
    if (!treename || !description) {
        const trees = await Tree.find().lean();
        return res.status(400).render('pages/treeshop', { trees, error: 'Tree name and description are required.' });
    }
    try {
        await Tree.create({ treename, description, image });
        res.redirect('/');
    } catch (err) {
        const trees = await Tree.find().lean();
        res.status(500).render('pages/treeshop', { trees, error: 'Error saving tree.' });
    }
});

// Reset - delete all
router.get('/reset', async (req, res) => {
    try {
        await Tree.deleteMany({});
        res.redirect('/');
    } catch (err) {
        res.status(500).send('Error resetting collection.');
    }
});

// About
router.get('/about', (req, res) => {
    res.render('pages/about');
});

module.exports = router;
