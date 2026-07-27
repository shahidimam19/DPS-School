const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Teacher = require('../models/Teacher');
const { protect } = require('../middleware/auth');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/teachers/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/', async (req, res) => {
    try {
        const teachers = await Teacher.find({ isActive: true }).sort({ name: 1 });
        res.json({ success: true, data: teachers });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.get('/all', protect, async (req, res) => {
    try {
        const teachers = await Teacher.find().sort({ name: 1 });
        res.json({ success: true, data: teachers });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.post('/', protect, upload.single('photo'), async (req, res) => {
    try {
        const photo = req.file ? `/uploads/teachers/${req.file.filename}` : '';
        const teacher = await Teacher.create({ ...req.body, photo });
        res.status(201).json({ success: true, data: teacher });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.put('/:id', protect, upload.single('photo'), async (req, res) => {
    try {
        const update = { ...req.body };
        if (req.file) update.photo = `/uploads/teachers/${req.file.filename}`;
        const teacher = await Teacher.findByIdAndUpdate(req.params.id, update, { new: true });
        res.json({ success: true, data: teacher });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.delete('/:id', protect, async (req, res) => {
    try {
        await Teacher.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Teacher deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
