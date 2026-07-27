const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
    studentName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    applyingForClass: { type: String, required: true },
    guardianName: { type: String, required: true },
    guardianPhone: { type: String, required: true },
    guardianEmail: { type: String, default: '' },
    address: { type: String, required: true },
    previousSchool: { type: String, default: '' },
    message: { type: String, default: '' },
    status: { type: String, enum: ['Pending', 'Under Review', 'Approved', 'Rejected'], default: 'Pending' },
    adminNotes: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Admission', admissionSchema);
