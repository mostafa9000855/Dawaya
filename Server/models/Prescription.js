const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  imageUrl: { type: String, required: true },
  doctorName: { type: String },
  patientNotes: { type: String },
  ocrExtractedMedicines: [{
    name: String,
    dosage: String,
    frequency: String,
    confidence: Number
  }],
  matchedPharmacyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Pharmacy' },
  status: { type: String, enum: ['uploaded', 'analyzed', 'fulfilled', 'rejected'], default: 'uploaded' }
}, { timestamps: true });

module.exports = mongoose.model('Prescription', prescriptionSchema);
