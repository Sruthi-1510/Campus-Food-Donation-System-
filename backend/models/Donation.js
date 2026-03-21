const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  foodName: { type: String, required: true },
  quantity: { type: String, required: true },
  location: { type: String, required: true },
  expiryTime: { type: Date, required: true },
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['available', 'picked', 'expired'], default: 'available' }
}, { timestamps: true });

module.exports = mongoose.model('Donation', donationSchema);
