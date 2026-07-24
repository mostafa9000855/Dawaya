const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getPharmacyOrders,
  updateOrderStatus,
  getAllOrders
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, createOrder);
router.get('/my-orders', protect, getMyOrders);
router.get('/pharmacy/:pharmacyId', protect, authorize('pharmacist', 'admin'), getPharmacyOrders);
router.put('/:id/status', protect, authorize('pharmacist', 'admin'), updateOrderStatus);
router.get('/all', protect, authorize('admin'), getAllOrders);

module.exports = router;
