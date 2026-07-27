const express = require('express');
const router = express.Router();
const Admission = require('../models/Admission');
const { protect } = require('../middleware/auth');

router.post('/', async (req, res) => {
    try {
        const admission = await Admission.create(req.body);
        res.status(201).json({ success: true, message: 'Admission enquiry submitted successfully!', data: admission });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.get('/', protect, async (req, res) => {
    try {
        const admissions = await Admission.find().sort({ createdAt: -1 });
        res.json({ success: true, data: admissions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.put('/:id', protect, async (req, res) => {
    try {
        const admission = await Admission.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, data: admission });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.delete('/:id', protect, async (req, res) => {
    try {
        await Admission.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
