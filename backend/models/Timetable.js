const mongoose = require('mongoose');

const periodSchema = new mongoose.Schema({
    periodNo: { type: Number, required: true },
    subject: { type: String, required: true },
    teacher: { type: String, default: '' },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true }
});

const timetableSchema = new mongoose.Schema({
    class: { type: String, required: true },
    section: { type: String, default: 'A' },
    day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], required: true },
    periods: [periodSchema]
}, { timestamps: true });

module.exports = mongoose.model('Timetable', timetableSchema);
