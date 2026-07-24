const User = require('../models/User');
const Pharmacy = require('../models/Pharmacy');
const Medicine = require('../models/Medicine');
const Order = require('../models/Order');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const [usersCount, pharmaciesCount, medicinesCount, ordersCount, totalRevenue] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Pharmacy.countDocuments({ isApproved: true }),
      Medicine.countDocuments(),
      Order.countDocuments(),
      Order.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }])
    ]);

    const recentOrders = await Order.find()
      .populate('userId', 'name email')
      .populate('pharmacyId', 'name')
      .sort({ createdAt: -1 })
      .limit(10);

    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        usersCount,
        pharmaciesCount,
        medicinesCount,
        ordersCount,
        totalRevenue: totalRevenue[0]?.total || 0,
        recentOrders,
        ordersByStatus
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, users });
  } catch (error) {
    next(error);
  }
};

exports.updateUserStatus = async (req, res, next) => {
  try {
    const { status, role } = req.body;
    const update = {};
    if (status) update.status = status;
    if (role) update.role = role;

    const user = await User.findByIdAndUpdate(req.params.id, update, { new: true });
    res.status(200).json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

exports.managePharmacy = async (req, res, next) => {
  try {
    const { isApproved, status } = req.body;
    const pharmacy = await Pharmacy.findByIdAndUpdate(
      req.params.id,
      { isApproved, status },
      { new: true }
    );
    res.status(200).json({ success: true, pharmacy });
  } catch (error) {
    next(error);
  }
};
