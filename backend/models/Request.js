const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  donationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Donation' },
  volunteerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'accepted', 'completed'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Request', requestSchema);