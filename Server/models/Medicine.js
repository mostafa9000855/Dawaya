const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameAr: { type: String, required: true },
  scientificName: { type: String, required: true },
  scientificNameAr: { type: String, required: true },
  category: { type: String, required: true }, // e.g. Painkillers, Antibiotics, Diabetes, Heart, Vitamins
  categoryAr: { type: String, required: true },
  price: { type: Number, required: true },
  currency: { type: String, default: 'EGP' },
  dosage: { type: String, required: true }, // e.g. 500mg
  form: { type: String, default: 'Tablets' }, // Tablets, Syrup, Injection, Cream
  formAr: { type: String, default: 'أقراص' },
  requiresPrescription: { type: Boolean, default: false },
  manufacturer: { type: String, required: true },
  description: { type: String },
  descriptionAr: { type: String },
  instructions: { type: String },
  instructionsAr: { type: String },
  sideEffects: [String],
  sideEffectsAr: [String],
  image: { type: String, default: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80' },
  alternatives: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Medicine' }],
  shortageRisk: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
  shortageRiskScore: { type: Number, default: 15 }, // percentage 0 - 100
  stocks: [{
    pharmacyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pharmacy' },
    quantity: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },
    priceOverride: { type: Number }
  }]
}, { timestamps: true });

medicineSchema.index({ name: 'text', nameAr: 'text', scientificName: 'text', category: 'text' });

module.exports = mongoose.model('Medicine', medicineSchema);
