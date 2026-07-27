const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rollNo: { type: String, required: true, unique: true },
    class: { type: String, required: true },
    section: { type: String, default: 'A' },
    guardianName: { type: String, required: true },
    guardianPhone: { type: String, required: true },
    address: { type: String },
    dateOfBirth: { type: Date },
    photo: { type: String, default: '' },
    admissionDate: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
