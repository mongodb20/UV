const mongoose = require('mongoose');

const ComplaintSchema = new mongoose.Schema({
    complaintNumber: { type: String, required: true, unique: true },
    citizen: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    citizenName: { type: String, required: true },
    citizenPhone: { type: String, required: true },
    complaintName: { type: String, required: true },
    complaintType: { type: String, enum: ['Electricity', 'Water', 'Road', 'Garbage'], required: true },
    address: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String },
    status: { type: String, enum: ['Sent', 'Viewed', 'On Progress', 'Resolved'], default: 'Sent' },
    date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Complaint', ComplaintSchema);