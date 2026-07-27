const express = require('express');
const router = express.Router();
const Timetable = require('../models/Timetable');
const { protect } = require('../middleware/auth');

router.get('/', async (req, res) => {
    try {
        const { class: cls, section } = req.query;
        const query = {};
        if (cls) query.class = cls;
        if (section) query.section = section;
        const timetable = await Timetable.find(query).sort({ day: 1 });
        res.json({ success: true, data: timetable });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.post('/', protect, async (req, res) => {
    try {
        const existing = await Timetable.findOne({ class: req.body.class, section: req.body.section, day: req.body.day });
        if (existing) {
            const updated = await Timetable.findByIdAndUpdate(existing._id, req.body, { new: true });
            return res.json({ success: true, data: updated });
        }
        const timetable = await Timetable.create(req.body);
        res.status(201).json({ success: true, data: timetable });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.put('/:id', protect, async (req, res) => {
    try {
        const tt = await Timetable.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, data: tt });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.delete('/:id', protect, async (req, res) => {
    try {
        await Timetable.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
