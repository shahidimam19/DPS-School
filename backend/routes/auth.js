const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        res.json({
            success: true,
            data: {
                _id: user._id,
                username: user.username,
                role: user.role,
                token: generateToken(user._id)
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// GET /api/auth/me
router.get('/me', async (req, res) => {
    try {
        const jwt_token = req.headers.authorization?.split(' ')[1];
        if (!jwt_token) return res.status(401).json({ success: false, message: 'No token' });
        const decoded = jwt.verify(jwt_token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');
        res.json({ success: true, data: user });
    } catch {
        res.status(401).json({ success: false, message: 'Invalid token' });
    }
});

module.exports = router;
