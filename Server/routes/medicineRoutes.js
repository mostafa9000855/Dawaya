const express = require('express');
const router = express.Router();
const {
  getMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine,
  getShortageAlerts
} = require('../controllers/medicineController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', getMedicines);
router.get('/shortages', getShortageAlerts);
router.get('/:id', getMedicineById);

router.post('/', protect, authorize('admin', 'pharmacist'), createMedicine);
router.put('/:id', protect, authorize('admin', 'pharmacist'), updateMedicine);
router.delete('/:id', protect, authorize('admin'), deleteMedicine);

module.exports = router;
