const express = require('express');
const router = express.Router();
const {
  getPharmacies,
  getPharmacyById,
  updateStock
} = require('../controllers/pharmacyController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getPharmacies);
router.get('/:id', getPharmacyById);
router.put('/stock', protect, authorize('pharmacist', 'admin'), updateStock);

module.exports = router;
