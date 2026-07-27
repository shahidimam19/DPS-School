const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    name: { type: String, required: true },
    designation: { type: String, default: 'Teacher' },
    subject: { type: String, required: true },
    qualification: { type: String, required: true },
    experience: { type: String, default: '' },
    phone: { type: String, default: '' },
    email: { type: String, default: '' },
    bio: { type: String, default: '' },
    photo: { type: String, default: '' },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Teacher', teacherSchema);
