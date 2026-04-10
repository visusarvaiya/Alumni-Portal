const mongoose = require('mongoose');

const universitySchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    website: { type: String },
    contactEmail: { type: String, required: true },
    logo: { type: String },
    subscriptionStatus: { type: String, enum: ['active', 'inactive', 'pending'], default: 'active' },
    adminCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('University', universitySchema);
