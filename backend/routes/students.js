const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Student = require('../models/Student');
const { protect } = require('../middleware/auth');

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/students/'),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

router.get('/', protect, async (req, res) => {
    try {
        const { class: cls, section, search } = req.query;
        const query = { isActive: true };
        if (cls) query.class = cls;
        if (section) query.section = section;
        if (search) query.name = { $regex: search, $options: 'i' };
        const students = await Student.find(query).sort({ name: 1 });
        res.json({ success: true, data: students });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

router.post('/', protect, upload.single('photo'), async (req, res) => {
    try {
        const photo = req.file ? `/uploads/students/${req.file.filename}` : '';
        const student = await Student.create({ ...req.body, photo });
        res.status(201).json({ success: true, data: student });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.put('/:id', protect, upload.single('photo'), async (req, res) => {
    try {
        const update = { ...req.body };
        if (req.file) update.photo = `/uploads/students/${req.file.filename}`;
        const student = await Student.findByIdAndUpdate(req.params.id, update, { new: true });
        res.json({ success: true, data: student });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
});

router.delete('/:id', protect, async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Student deleted' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
