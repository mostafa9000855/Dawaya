const Order = require('../models/Order');
const Medicine = require('../models/Medicine');

const generateOrderNumber = () => {
  return 'DWY-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
};

exports.createOrder = async (req, res, next) => {
  try {
    const { pharmacyId, items, type, deliveryAddress, paymentMethod, prescriptionImage, notes } = req.body;

    let totalAmount = 0;
    const processedItems = [];

    for (const item of items) {
      const medicine = await Medicine.findById(item.medicineId);
      if (!medicine) continue;
      const price = item.price || medicine.price;
      totalAmount += price * item.quantity;
      processedItems.push({
        medicineId: item.medicineId,
        medicineName: medicine.name,
        quantity: item.quantity,
        price
      });
    }

    const order = await Order.create({
      orderNumber: generateOrderNumber(),
      userId: req.user.id,
      pharmacyId,
      type: type || 'delivery',
      items: processedItems,
      totalAmount,
      deliveryFee: type === 'reservation' ? 0 : 15,
      deliveryAddress,
      paymentMethod: paymentMethod || 'cash',
      prescriptionImage,
      notes
    });

    await order.populate('pharmacyId userId');
    res.status(201).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user.id })
      .populate('pharmacyId', 'name nameAr phone address')
      .populate('items.medicineId', 'name nameAr image')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

exports.getPharmacyOrders = async (req, res, next) => {
  try {
    const { pharmacyId } = req.params;
    const orders = await Order.find({ pharmacyId })
      .populate('userId', 'name phone email avatar')
      .populate('items.medicineId', 'name nameAr')
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate('userId', 'name email phone');

    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.status(200).json({ success: true, order });
  } catch (error) {
    next(error);
  }
};

exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate('userId', 'name email')
      .populate('pharmacyId', 'name')
      .sort({ createdAt: -1 })
      .limit(100);
    res.status(200).json({ success: true, count: orders.length, orders });
  } catch (error) {
    next(error);
  }
};
