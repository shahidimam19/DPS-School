const express = require('express');
const router = express.Router();
const Result = require('../models/Result');
const { protect } = require('../middleware/auth');

router.get('/', async (req, res) => {
    try {
        const { rollNo, class: cls, academicYear, examType } = req.query;
        const query = { isPublished: true };
        if (rollNo) query.rollNo = rollNo;
        if (cls) query.class = cls;
        if (academicYear) query.academicYear = academicYear;
        if (examType) query.examType = examType;
        const results = await Result.find(query);
        res.json({ success: true, data: results });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.get('/all', protect, async (req, res) => {
    try {
        const results = await Result.find().sort({ createdAt: -1 });
        res.json({ success: true, data: results });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.post('/', protect, async (req, res) => {
    try {
        const result = await Result.create(req.body);
        res.status(201).json({ success: true, data: result });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.put('/:id', protect, async (req, res) => {
    try {
        const result = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!result) return res.status(404).json({ success: false, message: 'Result not found' });
        res.json({ success: true, data: result });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.delete('/:id', protect, async (req, res) => {
    try {
        await Result.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Result deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
