const express = require('express');
const router = express.Router();
const Notice = require('../models/Notice');
const { protect } = require('../middleware/auth');

// GET /api/notices - Public
router.get('/', async (req, res) => {
    try {
        const { category, limit = 20, page = 1 } = req.query;
        const query = { isActive: true };
        if (category) query.category = category;
        const notices = await Notice.find(query)
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);
        const total = await Notice.countDocuments(query);
        res.json({ success: true, data: notices, total, pages: Math.ceil(total / limit) });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET /api/notices/all - Admin (includes inactive)
router.get('/all', protect, async (req, res) => {
    try {
        const notices = await Notice.find().sort({ createdAt: -1 });
        res.json({ success: true, data: notices });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// POST /api/notices - Admin
router.post('/', protect, async (req, res) => {
    try {
        const notice = await Notice.create(req.body);
        res.status(201).json({ success: true, data: notice });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// PUT /api/notices/:id - Admin
router.put('/:id', protect, async (req, res) => {
    try {
        const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!notice) return res.status(404).json({ success: false, message: 'Notice not found' });
        res.json({ success: true, data: notice });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

// DELETE /api/notices/:id - Admin
router.delete('/:id', protect, async (req, res) => {
    try {
        const notice = await Notice.findByIdAndDelete(req.params.id);
        if (!notice) return res.status(404).json({ success: false, message: 'Notice not found' });
        res.json({ success: true, message: 'Notice deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
