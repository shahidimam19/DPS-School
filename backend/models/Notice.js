const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, enum: ['General', 'Exam', 'Holiday', 'Event', 'Admission', 'Other'], default: 'General' },
    isActive: { type: Boolean, default: true },
    priority: { type: String, enum: ['Low', 'Normal', 'High', 'Urgent'], default: 'Normal' },
    postedBy: { type: String, default: 'Admin' },
    attachment: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Notice', noticeSchema);
