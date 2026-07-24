const mongoose = require('mongoose');

const pharmacySchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameAr: { type: String, required: true },
  licenseNumber: { type: String, required: true, unique: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  phone: { type: String, required: true },
  email: { type: String },
  address: { type: String, required: true },
  addressAr: { type: String, required: true },
  city: { type: String, default: 'Cairo' },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  openingHours: { type: String, default: '08:00 AM - 12:00 AM' },
  isOpen24: { type: Boolean, default: false },
  rating: { type: Number, default: 4.8 },
  reviewCount: { type: Number, default: 24 },
  image: { type: String, default: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80' },
  isDeliveryAvailable: { type: Boolean, default: true },
  isApproved: { type: Boolean, default: true },
  status: { type: String, enum: ['active', 'closed', 'busy'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Pharmacy', pharmacySchema);
