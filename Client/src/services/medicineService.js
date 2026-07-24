import API from './api';

export const mockMedicines = [
  {
    _id: 'med-1',
    name: 'Panadol Extra',
    nameAr: 'بانادول إكسترا',
    scientificName: 'Paracetamol 500mg + Caffeine 65mg',
    scientificNameAr: 'باراسيتامول 500 ملجم + كافيين 65 ملجم',
    category: 'Pain relief',
    categoryAr: 'مسكنات الألم',
    price: 45,
    dosage: '500mg / 65mg',
    form: 'Tablets',
    formAr: 'أقراص',
    requiresPrescription: false,
    manufacturer: 'GSK Consumer Healthcare',
    description: 'Fast effective relief from tough pain including headache, migraine, toothache and period pain.',
    descriptionAr: 'راحة سريعة وفعالة من الآلام الشديدة بما في ذلك الصداع والصداع النصفي وآلام الأسنان وآلام الدورة الشهرية.',
    instructions: 'Take 1 to 2 tablets every 4 to 6 hours as needed.',
    instructionsAr: 'تناول 1 إلى 2 قرص كل 4 إلى 6 ساعات حسب الحاجة.',
    shortageRisk: 'low',
    shortageRiskScore: 10,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    stocks: [
      { pharmacyName: 'صيدلية العزبي - المعادي', price: 45, inStock: true, distance: '0.8 كم' },
      { pharmacyName: 'صيدلية سيف - الزمالك', price: 43, inStock: true, distance: '2.1 كم' },
      { pharmacyName: 'صيدلية الرعاية - مصر الجديدة', price: 45, inStock: false, distance: '4.5 كم' }
    ]
  },
  {
    _id: 'med-2',
    name: 'Cataflam 50mg',
    nameAr: 'كاتافلام 50 ملجم',
    scientificName: 'Diclofenac Potassium 50mg',
    scientificNameAr: 'ديكلوفيناك البوتاسيوم 50 ملجم',
    category: 'Pain relief',
    categoryAr: 'مسكنات الألم',
    price: 60,
    dosage: '50mg',
    form: 'Tablets',
    formAr: 'أقراص',
    requiresPrescription: false,
    manufacturer: 'Novartis',
    description: 'Non-steroidal anti-inflammatory drug for acute pain and muscular pain.',
    descriptionAr: 'دواء مضاد للالتهابات غير ستيرويدي للآلام الحادة وآلام العضلات.',
    instructions: 'Take 1 tablet after meals.',
    instructionsAr: 'تناول قرص واحد بعد الوجبات.',
    shortageRisk: 'low',
    shortageRiskScore: 15,
    image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80',
    stocks: [
      { pharmacyName: 'صيدلية العزبي - المعادي', price: 60, inStock: true, distance: '0.8 كم' },
      { pharmacyName: 'صيدلية سيف - الزمالك', price: 58, inStock: true, distance: '2.1 كم' }
    ]
  },
  {
    _id: 'med-3',
    name: 'Augmentin 1g',
    nameAr: 'أوجمنتين 1 جرام',
    scientificName: 'Amoxicillin 875mg + Clavulanic Acid 125mg',
    scientificNameAr: 'أموكسيسيلين 875 ملجم + حمض الكلافولانيك 125 ملجم',
    category: 'Antibiotics',
    categoryAr: 'المضادات الحيوية',
    price: 110,
    dosage: '1g',
    form: 'Tablets',
    formAr: 'أقراص',
    requiresPrescription: true,
    manufacturer: 'GlaxoSmithKline',
    description: 'Broad spectrum antibiotic used to treat bacterial infections.',
    descriptionAr: 'مضاد حيوي واسع المجال يستخدم لعلاج الالتهابات البكتيرية.',
    instructions: 'Take 1 tablet every 12 hours with meals.',
    instructionsAr: 'تناول قرص واحد كل 12 ساعة مع الوجبات.',
    shortageRisk: 'medium',
    shortageRiskScore: 48,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80',
    stocks: [
      { pharmacyName: 'صيدلية العزبي - المعادي', price: 110, inStock: true, distance: '0.8 كم' },
      { pharmacyName: 'صيدلية سيف - الزمالك', price: 110, inStock: false, distance: '2.1 كم' }
    ]
  },
  {
    _id: 'med-4',
    name: 'Clexane 40mg',
    nameAr: 'كليكسان 40 ملجم',
    scientificName: 'Enoxaparin Sodium',
    scientificNameAr: 'إنوكسبارين الصوديوم',
    category: 'Cardiovascular',
    categoryAr: 'أمراض القلب والأوعية',
    price: 280,
    dosage: '40mg',
    form: 'Injection',
    formAr: 'حقن',
    requiresPrescription: true,
    manufacturer: 'Sanofi',
    description: 'Anticoagulant used to prevent and treat deep vein thrombosis and blood clots.',
    descriptionAr: 'مضاد للتجلط يستخدم لمنع وعلاج الجلطات الدموية.',
    instructions: 'Subcutaneous injection as directed by physician.',
    instructionsAr: 'حقن تحت الجلد حسب توجيهات الطبيب.',
    shortageRisk: 'high',
    shortageRiskScore: 85,
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=600&q=80',
    stocks: [
      { pharmacyName: 'صيدلية العزبي - المعادي', price: 280, inStock: false, distance: '0.8 كم' },
      { pharmacyName: 'صيدلية سيف - الزمالك', price: 290, inStock: true, distance: '2.1 كم' }
    ]
  },
  {
    _id: 'med-5',
    name: 'Glucophage XR 1000mg',
    nameAr: 'جلوكوفاج إكس آر 1000 ملجم',
    scientificName: 'Metformin Hydrochloride 1000mg',
    scientificNameAr: 'سيدوفاج / ميتفورمين 1000 ملجم',
    category: 'Diabetes',
    categoryAr: 'أدوية السكري',
    price: 75,
    dosage: '1000mg',
    form: 'Tablets',
    formAr: 'أقراص',
    requiresPrescription: true,
    manufacturer: 'Merck',
    description: 'Extended release formulation for type 2 diabetes management.',
    descriptionAr: 'تركيبة ممتدة المفعول لإدارة مرض السكري من النوع الثاني.',
    instructions: 'Take once daily with evening meal.',
    instructionsAr: 'تناول مرة واحدة يومياً مع وجبة العشاء.',
    shortageRisk: 'low',
    shortageRiskScore: 20,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80',
    stocks: [
      { pharmacyName: 'صيدلية العزبي - المعادي', price: 75, inStock: true, distance: '0.8 كم' }
    ]
  },
  {
    _id: 'med-6',
    name: 'Congestal Tablets',
    nameAr: 'كونجستال أقراص',
    scientificName: 'Paracetamol + Chlorpheniramine + Pseudoephedrine',
    scientificNameAr: 'باراسيتامول + كلورفينيرامين + سودوإيفيدرين',
    category: 'Cold & Flu',
    categoryAr: 'البرد والإنفلونزا',
    price: 33,
    dosage: 'Standard',
    form: 'Tablets',
    formAr: 'أقراص',
    requiresPrescription: false,
    manufacturer: 'SIGMA Pharmaceutical',
    description: 'Relief from common cold symptoms, runny nose and fever.',
    descriptionAr: 'علاج أعراض البرد والرشح والصداع والرشح الأنفى.',
    instructions: '1 tablet 3 times daily after meals.',
    instructionsAr: 'قرص واحد 3 مرات يومياً بعد الأكل.',
    shortageRisk: 'medium',
    shortageRiskScore: 50,
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=600&q=80',
    stocks: [
      { pharmacyName: 'صيدلية العزبي - المعادي', price: 33, inStock: true, distance: '0.8 كم' },
      { pharmacyName: 'صيدلية سيف - الزمالك', price: 33, inStock: true, distance: '2.1 كم' }
    ]
  }
];

export const fetchMedicines = async (params = {}) => {
  try {
    const res = await API.get('/medicines', { params });
    if (res.data.success && res.data.medicines.length > 0) return res.data.medicines;
  } catch (err) {
    console.warn('Using local mock medicines dataset');
  }

  let filtered = [...mockMedicines];
  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(m =>
      m.name.toLowerCase().includes(q) ||
      m.nameAr.includes(q) ||
      m.scientificName.toLowerCase().includes(q) ||
      m.categoryAr.includes(q)
    );
  }
  if (params.category && params.category !== 'all') {
    filtered = filtered.filter(m => m.category === params.category || m.categoryAr === params.category);
  }
  return filtered;
};

export const fetchMedicineById = async (id) => {
  try {
    const res = await API.get(`/medicines/${id}`);
    if (res.data.success) return res.data.medicine;
  } catch (err) {
    console.warn('Using local mock medicine details');
  }
  return mockMedicines.find(m => m._id === id) || mockMedicines[0];
};
