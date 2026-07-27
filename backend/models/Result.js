const mongoose = require('mongoose');

const subjectResultSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    maxMarks: { type: Number, default: 100 },
    marksObtained: { type: Number, required: true },
    grade: { type: String, default: '' }
});

const resultSchema = new mongoose.Schema({
    studentName: { type: String, required: true },
    rollNo: { type: String, required: true },
    class: { type: String, required: true },
    section: { type: String, default: 'A' },
    examType: { type: String, enum: ['Half Yearly', 'Annual', 'Unit Test 1', 'Unit Test 2', 'Pre-Board'], required: true },
    academicYear: { type: String, required: true },
    subjects: [subjectResultSchema],
    totalMarks: { type: Number, default: 0 },
    obtainedMarks: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    grade: { type: String, default: '' },
    rank: { type: Number, default: 0 },
    remarks: { type: String, default: '' },
    isPublished: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);
