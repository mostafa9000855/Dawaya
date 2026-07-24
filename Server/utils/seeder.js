const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Medicine = require('../models/Medicine');
const Pharmacy = require('../models/Pharmacy');
const Order = require('../models/Order');

dotenv.config();

const samplePharmacies = [
  {
    name: 'El-Ezaby Pharmacy - Maadi',
    nameAr: 'صيدلية العزبي - المعادي',
    licenseNumber: 'PH-EG-10293',
    phone: '+201001234567',
    address: 'Road 9, Building 42, Maadi, Cairo',
    addressAr: 'شارع 9، مبنى 42، المعادي، القاهرة',
    city: 'Cairo',
    location: { lat: 29.9602, lng: 31.2569 },
    isOpen24: true,
    rating: 4.9,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80',
    isApproved: true
  },
  {
    name: 'Seif Pharmacy - Zamalek',
    nameAr: 'صيدلية سيف - الزمالك',
    licenseNumber: 'PH-EG-44821',
    phone: '+201009876543',
    address: '26th of July St, Zamalek, Cairo',
    addressAr: 'شارع 26 يوليو، الزمالك، القاهرة',
    city: 'Cairo',
    location: { lat: 30.0617, lng: 31.2198 },
    isOpen24: true,
    rating: 4.8,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=600&q=80',
    isApproved: true
  },
  {
    name: 'Care & Cure Pharmacy - Heliopolis',
    nameAr: 'صيدلية الرعاية والشفاء - مصر الجديدة',
    licenseNumber: 'PH-EG-88301',
    phone: '+201005554433',
    address: 'El-Merghany St, Heliopolis, Cairo',
    addressAr: 'شارع الميرغني، مصر الجديدة، القاهرة',
    city: 'Cairo',
    location: { lat: 30.0891, lng: 31.3287 },
    isOpen24: false,
    rating: 4.7,
    reviewCount: 64,
    image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80',
    isApproved: true
  }
];

const sampleMedicines = [
  {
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
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80'
  },
  {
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
    image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=600&q=80'
  },
  {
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
    shortageRiskScore: 45,
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Clexane 40mg (0.4ml)',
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
    shortageRiskScore: 82,
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=600&q=80'
  },
  {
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
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80'
  },
  {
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
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=600&q=80'
  }
];

const seedData = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/dawaya_db';
    await mongoose.connect(connStr);
    console.log('[Seeder] Connected to MongoDB...');

    await User.deleteMany();
    await Medicine.deleteMany();
    await Pharmacy.deleteMany();
    await Order.deleteMany();

    // Create Pharmacies
    const createdPharmacies = await Pharmacy.insertMany(samplePharmacies);
    console.log(`[Seeder] Created ${createdPharmacies.length} pharmacies.`);

    // Create Users
    const admin = await User.create({
      name: 'Dr. Sarah El-Sayed (Admin)',
      email: 'admin@dawaya.com',
      password: 'password123',
      role: 'admin',
      phone: '+201000000001'
    });

    const pharmacist = await User.create({
      name: 'Dr. Omar Khaled (Pharmacist)',
      email: 'pharmacist@dawaya.com',
      password: 'password123',
      role: 'pharmacist',
      phone: '+201000000002',
      pharmacyId: createdPharmacies[0]._id
    });

    const patient = await User.create({
      name: 'Ahmed Mahmoud (Patient)',
      email: 'user@dawaya.com',
      password: 'password123',
      role: 'user',
      phone: '+201000000003'
    });

    console.log('[Seeder] Created Demo Users: admin@dawaya.com, pharmacist@dawaya.com, user@dawaya.com (password: password123)');

    // Create Medicines with stocks
    const medsWithStocks = sampleMedicines.map(med => ({
      ...med,
      stocks: createdPharmacies.map(p => ({
        pharmacyId: p._id,
        quantity: Math.floor(Math.random() * 50) + 5,
        inStock: true
      }))
    }));

    const createdMedicines = await Medicine.insertMany(medsWithStocks);
    console.log(`[Seeder] Created ${createdMedicines.length} medicines with pharmacy stocks.`);

    process.exit(0);
  } catch (error) {
    console.error('[Seeder Error]', error);
    process.exit(1);
  }
};

seedData();
