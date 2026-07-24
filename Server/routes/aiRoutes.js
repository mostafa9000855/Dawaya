const express = require('express');
const router = express.Router();
const {
  getMedicineAlternatives,
  analyzePrescription,
  getMedicineInfo,
  getShortageRiskReport
} = require('../controllers/aiController');

router.get('/alternatives/:medicineId', getMedicineAlternatives);
router.post('/analyze-prescription', analyzePrescription);
router.post('/assistant', getMedicineInfo);
router.get('/shortage-report', getShortageRiskReport);

module.exports = router;
