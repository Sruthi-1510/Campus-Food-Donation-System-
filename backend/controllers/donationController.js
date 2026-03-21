const Donation = require('../models/Donation');

// Donor adds food
exports.createDonation = async (req, res) => {
  try {
    const { foodName, quantity, location, expiryTime } = req.body;
    const donation = await Donation.create({
      foodName,
      quantity,
      location,
      expiryTime,
      donorId: req.user.id,
      status: 'available'
    });
    res.status(201).json({ message: 'Donation added successfully', donation });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Anyone logged in can view available donations
exports.getAvailableDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ status: 'available' })
      .populate('donorId', 'name email')
      .sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Donor views only their own donations
exports.getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donorId: req.user.id })
      .sort({ createdAt: -1 });
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Donor can delete their own donation (only if still available)
exports.deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });

    if (donation.donorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not your donation' });
    }
    if (donation.status !== 'available') {
      return res.status(400).json({ message: 'Cannot delete a picked or expired donation' });
    }

    await donation.deleteOne();
    res.json({ message: 'Donation deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Donor can update their own donation (only if still available)
exports.updateDonation = async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id);
    if (!donation) return res.status(404).json({ message: 'Donation not found' });

    if (donation.donorId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not your donation' });
    }
    if (donation.status !== 'available') {
      return res.status(400).json({ message: 'Cannot edit a picked or expired donation' });
    }

    const updated = await Donation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Donation updated', updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};