const express = require('express');
const router = express.Router();
const { getDashboardStats, getAllUsers, updateUserStatus, managePharmacy } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.put('/users/:id', updateUserStatus);
router.put('/pharmacies/:id', managePharmacy);

module.exports = router;
