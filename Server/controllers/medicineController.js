const Medicine = require('../models/Medicine');

exports.getMedicines = async (req, res, next) => {
  try {
    const { search, category, shortage, limit = 50 } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { nameAr: { $regex: search, $options: 'i' } },
        { scientificName: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    if (shortage) {
      query.shortageRisk = shortage;
    }

    const medicines = await Medicine.find(query).limit(parseInt(limit)).populate('alternatives').populate('stocks.pharmacyId');
    res.status(200).json({ success: true, count: medicines.length, medicines });
  } catch (error) {
    next(error);
  }
};

exports.getMedicineById = async (req, res, next) => {
  try {
    const medicine = await Medicine.findById(req.params.id)
      .populate('alternatives')
      .populate('stocks.pharmacyId');

    if (!medicine) {
      return res.status(404).json({ success: false, message: 'Medicine not found' });
    }

    res.status(200).json({ success: true, medicine });
  } catch (error) {
    next(error);
  }
};

exports.createMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.create(req.body);
    res.status(201).json({ success: true, medicine });
  } catch (error) {
    next(error);
  }
};

exports.updateMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!medicine) {
      return res.status(404).json({ success: false, message: 'Medicine not found' });
    }
    res.status(200).json({ success: true, medicine });
  } catch (error) {
    next(error);
  }
};

exports.deleteMedicine = async (req, res, next) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Medicine deleted' });
  } catch (error) {
    next(error);
  }
};

exports.getShortageAlerts = async (req, res, next) => {
  try {
    const shortageMedicines = await Medicine.find({ shortageRisk: { $in: ['medium', 'high'] } }).sort({ shortageRiskScore: -1 });
    res.status(200).json({ success: true, medicines: shortageMedicines });
  } catch (error) {
    next(error);
  }
};
