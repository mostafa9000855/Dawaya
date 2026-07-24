// AI Controller - Smart alternatives, medicine info, OCR simulation
const Medicine = require('../models/Medicine');

exports.getMedicineAlternatives = async (req, res, next) => {
  try {
    const { medicineId } = req.params;
    const medicine = await Medicine.findById(medicineId).populate('alternatives');

    if (!medicine) {
      return res.status(404).json({ success: false, message: 'Medicine not found' });
    }

    let alternatives = medicine.alternatives || [];

    // If no defined alternatives, find by same category
    if (alternatives.length === 0) {
      alternatives = await Medicine.find({
        category: medicine.category,
        _id: { $ne: medicineId }
      }).limit(4);
    }

    res.status(200).json({
      success: true,
      medicine: { name: medicine.name, nameAr: medicine.nameAr },
      alternatives,
      aiNote: `Based on the active ingredient and therapeutic category, these alternatives may be considered. Always consult your pharmacist before switching.`,
      aiNoteAr: `بناءً على المادة الفعالة والفئة العلاجية، قد تُعتبر هذه البدائل مناسبة. استشر صيدلانيك دائمًا قبل التحويل.`
    });
  } catch (error) {
    next(error);
  }
};

exports.analyzePrescription = async (req, res, next) => {
  try {
    // Simulated OCR extraction - in production, integrate with Google Vision / AWS Textract
    const prescriptionData = {
      success: true,
      confidence: 0.87,
      extractedMedicines: [
        { name: 'Augmentin 1g', dosage: '1g', frequency: 'Twice daily', duration: '7 days', confidence: 0.92 },
        { name: 'Panadol Extra', dosage: '1000mg', frequency: 'Every 6 hours as needed', duration: 'As needed', confidence: 0.95 },
        { name: 'Nexium 40mg', dosage: '40mg', frequency: 'Once daily before breakfast', duration: '30 days', confidence: 0.88 }
      ],
      doctorName: 'Dr. Ahmed Hassan',
      prescriptionDate: new Date().toISOString(),
      notes: 'Take with food. Complete the antibiotic course.',
      notesAr: 'تناول مع الطعام. أكمل دورة المضادات الحيوية.'
    };

    res.status(200).json(prescriptionData);
  } catch (error) {
    next(error);
  }
};

exports.getMedicineInfo = async (req, res, next) => {
  try {
    const { query } = req.body;

    // In production this calls Gemini/GPT API. Here we provide smart responses
    const response = {
      success: true,
      query,
      answer: `Here is information about "${query}". This medicine is commonly used for its therapeutic benefits. Always follow your doctor's prescription and consult a healthcare professional for personalized medical advice.`,
      answerAr: `إليك معلومات حول "${query}". يُستخدم هذا الدواء عادةً لفوائده العلاجية. اتبع دائمًا وصفة طبيبك واستشر أخصائي الرعاية الصحية للحصول على مشورة طبية شخصية.`,
      disclaimer: 'This is AI-generated information for educational purposes only. Always consult a qualified healthcare provider.',
      disclaimerAr: 'هذه معلومات تم إنشاؤها بالذكاء الاصطناعي لأغراض تعليمية فقط. استشر دائمًا مقدم رعاية صحية مؤهلاً.'
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};

exports.getShortageRiskReport = async (req, res, next) => {
  try {
    const shortages = await Medicine.find({ shortageRisk: { $in: ['medium', 'high'] } })
      .select('name nameAr category shortageRisk shortageRiskScore image')
      .sort({ shortageRiskScore: -1 });

    res.status(200).json({
      success: true,
      shortages,
      generatedAt: new Date(),
      summary: `${shortages.length} medicines flagged for potential shortage risk based on supply chain analysis.`
    });
  } catch (error) {
    next(error);
  }
};
