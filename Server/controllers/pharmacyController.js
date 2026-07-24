const Pharmacy = require('../models/Pharmacy');
const Medicine = require('../models/Medicine');

exports.getPharmacies = async (req, res, next) => {
  try {
    const { city, open24 } = req.query;
    let query = { isApproved: true };

    if (city) query.city = city;
    if (open24 === 'true') query.isOpen24 = true;

    const pharmacies = await Pharmacy.find(query);
    res.status(200).json({ success: true, count: pharmacies.length, pharmacies });
  } catch (error) {
    next(error);
  }
};

exports.getPharmacyById = async (req, res, next) => {
  try {
    const pharmacy = await Pharmacy.findById(req.params.id);
    if (!pharmacy) {
      return res.status(404).json({ success: false, message: 'Pharmacy not found' });
    }

    // Get stock list for this pharmacy
    const stocks = await Medicine.find({ 'stocks.pharmacyId': pharmacy._id });

    res.status(200).json({ success: true, pharmacy, stocksCount: stocks.length });
  } catch (error) {
    next(error);
  }
};

exports.updateStock = async (req, res, next) => {
  try {
    const { medicineId, quantity, inStock, priceOverride } = req.body;
    const pharmacyId = req.user.pharmacyId || req.params.id;

    const medicine = await Medicine.findById(medicineId);
    if (!medicine) {
      return res.status(404).json({ success: false, message: 'Medicine not found' });
    }

    const stockIndex = medicine.stocks.findIndex(s => s.pharmacyId && s.pharmacyId.toString() === pharmacyId.toString());

    if (stockIndex > -1) {
      if (quantity !== undefined) medicine.stocks[stockIndex].quantity = quantity;
      if (inStock !== undefined) medicine.stocks[stockIndex].inStock = inStock;
      if (priceOverride !== undefined) medicine.stocks[stockIndex].priceOverride = priceOverride;
    } else {
      medicine.stocks.push({
        pharmacyId,
        quantity: quantity || 10,
        inStock: inStock !== undefined ? inStock : true,
        priceOverride
      });
    }

    await medicine.save();
    res.status(200).json({ success: true, message: 'Stock updated successfully', medicine });
  } catch (error) {
    next(error);
  }
};
