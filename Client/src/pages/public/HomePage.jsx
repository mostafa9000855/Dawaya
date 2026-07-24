import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  FileText,
  Sparkles,
  ShieldCheck,
  Zap,
  MapPin,
  Bot,
  ArrowRight,
  TrendingUp,
  HeartPulse,
  Award,
  Activity,
  CheckCircle2
} from 'lucide-react';
import MedicineCard from '../../components/medicine/MedicineCard';
import PriceCompareModal from '../../components/medicine/PriceCompareModal';
import ShortagePredictor from '../../components/ai/ShortagePredictor';
import PharmacyMap from '../../components/map/PharmacyMap';
import { mockMedicines } from '../../services/medicineService';

export const HomePage = ({ onOpenAiAssistant, onOpenOcr }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [compareMedicine, setCompareMedicine] = useState(null);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const categories = [
    { id: 'all', name: 'الكل', nameAr: 'جميع الأدوية', icon: '💊' },
    { id: 'Pain relief', name: 'Pain relief', nameAr: 'مسكنات الألم', icon: '⚡' },
    { id: 'Antibiotics', name: 'Antibiotics', nameAr: 'المضادات الحيوية', icon: '🧬' },
    { id: 'Diabetes', name: 'Diabetes', nameAr: 'أدوية السكري', icon: '🩸' },
    { id: 'Cold & Flu', name: 'Cold & Flu', nameAr: 'البرد والإنفلونزا', icon: '❄️' },
    { id: 'Cardiovascular', name: 'Cardiovascular', nameAr: 'أمراض القلب', icon: '🫀' }
  ];

  const filteredMedicines = selectedCategory === 'all'
    ? mockMedicines
    : mockMedicines.filter(m => m.category === selectedCategory);

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 lg:py-24 bg-gradient-to-b from-primary-500/10 via-slate-50 to-transparent dark:from-primary-950/40 dark:via-slate-900 dark:to-slate-900 rounded-b-[40px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-slate-800 border border-primary-200 dark:border-primary-800 shadow-md shadow-primary-500/10 animate-fade-in">
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                المنظومة الأولى الذكية المدعومة بالذكاء الاصطناعي
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.25]">
              ابحث عن دوائك، قارن الأسعار، واستلمه خلال <span className="bg-gradient-to-r from-primary-600 via-accent-500 to-emerald-500 bg-clip-text text-transparent">دقائق</span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              منصة الرعاية الصحية الذكية التي تربطك بأكثر من 1,200 صيدلية معتمدة وتوفر لك بدائل الأدوية، قراءة الروشتات، والتوصيل السريع.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto pt-2">
              <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-3xl p-2 shadow-2xl shadow-primary-500/15 border border-slate-200/80 dark:border-slate-700">
                <Search className="w-6 h-6 text-primary-500 mr-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث باسم الدواء، المادة الفعالة، أو المرض (مثلاً: بانادول، أوجمنتين)..."
                  className="w-full bg-transparent border-none text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none px-2"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-primary-500/25 transition shrink-0 flex items-center gap-1.5"
                >
                  بحث سريع
                </button>
              </div>
            </form>

            {/* Quick Actions Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <button
                onClick={onOpenOcr}
                className="px-5 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md hover:shadow-lg text-slate-800 dark:text-slate-100 font-bold text-xs sm:text-sm flex items-center gap-2 transition hover:scale-105"
              >
                <FileText className="w-4 h-4 text-accent-500" />
                📸 رفع روشتة بالذكاء الاصطناعي
              </button>

              <button
                onClick={onOpenAiAssistant}
                className="px-5 py-3 rounded-2xl bg-primary-50 dark:bg-primary-950/60 border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 font-bold text-xs sm:text-sm flex items-center gap-2 transition hover:scale-105"
              >
                <Bot className="w-4 h-4 text-primary-500" />
                🤖 المساعد الطبي الذكي
              </button>
            </div>

            {/* Trust Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto pt-6 border-t border-slate-200/60 dark:border-slate-800 text-center">
              <div>
                <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">+50,000</div>
                <div className="text-[11px] text-slate-500 font-medium">مستخدم نشط</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-primary-600 dark:text-primary-400">+1,200</div>
                <div className="text-[11px] text-slate-500 font-medium">صيدلية معتمدة</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">+15,000</div>
                <div className="text-[11px] text-slate-500 font-medium">دواء مسجل</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Category Filters */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary-500" />
              تصفح الفئات الدوائية
            </h2>
            <Link to="/search" className="text-xs font-bold text-primary-600 dark:text-primary-400 hover:underline">
              عرض جميع الفئات ←
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 border ${
                  selectedCategory === cat.id
                    ? 'bg-primary-500 text-white border-primary-500 shadow-md shadow-primary-500/20'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.nameAr}</span>
              </button>
            ))}
          </div>
        </section>

        {/* AI Medicine Shortage Predictor Banner */}
        <section>
          <ShortagePredictor onSelectAlternative={(med) => setCompareMedicine(med)} />
        </section>

        {/* Featured Medicines Grid */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">الأدوية الأكثر طلباً وتوفراً</h2>
              <p className="text-xs text-slate-500">أدوية معتمدة ومطابقة للمواصفات الطبية مع ضمان الأسعار الرسمية</p>
            </div>
            <Link to="/search" className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-primary-50 hover:text-primary-600 transition">
              عرض الكتالوج الكامل
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMedicines.map((med) => (
              <MedicineCard
                key={med._id}
                medicine={med}
                onComparePrices={(m) => setCompareMedicine(m)}
                onViewDetails={(m) => navigate(`/search?q=${encodeURIComponent(m.nameAr)}`)}
              />
            ))}
          </div>
        </section>

        {/* Nearby Interactive Pharmacy Map */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-secondary-500" />
                شبكة الصيدليات المعتمدة والقريبة منك
              </h2>
              <p className="text-xs text-slate-500">تصفح الصيدليات المفتوحة 24 ساعة، تتبع المخزون اللحظي ومسافة التوصيل</p>
            </div>
            <Link to="/pharmacies" className="px-4 py-2 rounded-xl bg-secondary-500 text-white font-bold text-xs shadow-md shadow-secondary-500/20 hover:bg-secondary-600 transition">
              تصفح كامل خريطة الصيدليات
            </Link>
          </div>

          <PharmacyMap />
        </section>

        {/* Why Dawaya Platform Highlights */}
        <section className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-xl space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">لماذا منصة دوائي هي الاختيار الأول؟</h2>
            <p className="text-xs text-slate-500">تكنولوجيا فائقة التطوير تسخر الذكاء الاصطناعي لخدمة صحتك وسلامة عائلتك</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-primary-100 dark:bg-primary-950 text-primary-600 flex items-center justify-center font-bold text-xl">
                ⚡
              </div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">بدائل الدواء الذكية</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                اكتشف بدائل آمنة تحتوي على نفس المادة الفعالة فوراً عند عدم توفر الدواء في الصيدليات القريبة.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-secondary-100 dark:bg-secondary-950 text-secondary-600 flex items-center justify-center font-bold text-xl">
                📸
              </div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">تحليل الروشتات بالفحص الضوئي</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                التقط صورة للروشتة ليقوم نظام OCR بالتعرف الذكي على أسماء الأدوية وجدولتها تلقائياً.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 flex items-center justify-center font-bold text-xl">
                ⏰
              </div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">منبه وتذكير الجرعات الذكي</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                تنبيهات منتظمة بمواعيد أخذ العلاج والجرعات اليومية مع خاصية التنبيه لأفراد العائلة.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Modals */}
      <PriceCompareModal
        medicine={compareMedicine}
        isOpen={!!compareMedicine}
        onClose={() => setCompareMedicine(null)}
      />
    </div>
  );
};

export default HomePage;
