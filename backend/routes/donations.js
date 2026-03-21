const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');
const verify = require('../middleware/verifyMiddleware');
const {
  createDonation,
  getAvailableDonations,
  getMyDonations,
  deleteDonation,
  updateDonation
} = require('../controllers/donationController');

// Only donors can add food
router.post('/', auth, role('donor'), createDonation);

// Any logged-in verified volunteer or donor can view available food
router.get('/', auth, verify, getAvailableDonations);

// Donor views their own donations
router.get('/mine', auth, role('donor'), getMyDonations);

// Donor edits their donation
router.put('/:id', auth, role('donor'), updateDonation);

// Donor deletes their donation
router.delete('/:id', auth, role('donor'), deleteDonation);

module.exports = router;