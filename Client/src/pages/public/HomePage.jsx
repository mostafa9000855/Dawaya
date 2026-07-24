import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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
  CheckCircle2,
  Mic,
  Eye,
  Truck,
  CreditCard,
  MessageSquare,
  AlertTriangle
} from 'lucide-react';
import MedicineCard from '../../components/medicine/MedicineCard';
import PriceCompareModal from '../../components/medicine/PriceCompareModal';
import ShortagePredictor from '../../components/ai/ShortagePredictor';
import PharmacyMap from '../../components/map/PharmacyMap';
import { mockMedicines } from '../../services/medicineService';

export const HomePage = ({ onOpenAiAssistant, onOpenOcr, onOpenVoice, onOpenPillId, onOpenWhatsapp }) => {
  const { t } = useTranslation();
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

  const innovationsList = [
    {
      title: t('innovations.voiceTitle', '🎙️ البحث الصوتي الذكي'),
      desc: t('innovations.voiceDesc', 'ابحث عن الأدوية بصوتك باللغة العربية أو الإنجليزية'),
      action: onOpenVoice,
      badge: 'PRO',
    },
    {
      title: t('innovations.checkerTitle', '💊 فاحص التفاعلات الدوائية'),
      desc: t('innovations.checkerDesc', 'اكتشف التداخلات الخطيرة بين الأدوية قبل تناولها'),
      link: '/drug-checker',
      badge: 'SAFETY',
    },
    {
      title: t('innovations.shortageTitle', '🚨 رادار النواقص وحجز البدائل'),
      desc: t('innovations.shortageDesc', 'ارصد نقص الأدوية واحجز البديل الكيميائي المطابق'),
      link: '/shortage-radar',
      badge: 'RADAR',
    },
    {
      title: t('innovations.pillIdTitle', '📲 المعرف البصري للأقراص'),
      desc: t('innovations.pillIdDesc', 'تعرف على اسم الدواء وجرعته من خلال الشكل واللون'),
      action: onOpenPillId,
      badge: 'VISION',
    },
    {
      title: t('innovations.trackingTitle', '🚴 تتبع الدليفري اللحظي'),
      desc: t('innovations.trackingDesc', 'شاهد مكان مندوب التوصيل وسرعة وصوله على الخريطة'),
      link: '/order-tracking',
      badge: 'LIVE',
    },
    {
      title: t('innovations.insuranceTitle', '💳 حاسبة التأمين الطبي'),
      desc: t('innovations.insuranceDesc', 'احسب نسبة تغطية شركة التأمين والمبلغ المتبقي'),
      link: '/insurance',
      badge: 'COPAY',
    },
    {
      title: t('innovations.whatsappTitle', '📲 تنبيهات الواتساب التلقائية'),
      desc: t('innovations.whatsappDesc', 'تذكر مواعيد جرعاتك عبر رسائل واتساب مباشرة'),
      action: onOpenWhatsapp,
      badge: 'ALERTS',
    },
  ];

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
                {t('hero.badge', '✨ المنظومة الأولى الذكية المدعومة بالذكاء الاصطناعي')}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.25]">
              {t('hero.title', 'ابحث عن دوائك، قارن الأسعار، واستلمه خلال دقائق')}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              {t('hero.subtitle', 'منصة الرعاية الصحية الذكية التي تربطك بأكثر من 1,200 صيدلية معتمدة وتوفر لك بدائل الأدوية، قراءة الروشتات، والتوصيل السريع.')}
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto pt-2">
              <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-3xl p-2 shadow-2xl shadow-primary-500/15 border border-slate-200/80 dark:border-slate-700">
                <Search className="w-6 h-6 text-primary-500 mr-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('hero.searchPlaceholder', 'ابحث باسم الدواء، المادة الفعالة، أو المرض (مثلاً: بانادول، أوجمنتين)...')}
                  className="w-full bg-transparent border-none text-xs sm:text-sm font-medium text-slate-900 dark:text-white focus:outline-none px-2"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-primary-500/25 transition shrink-0 flex items-center gap-1.5"
                >
                  {t('hero.btnSearch', 'بحث سريع')}
                </button>
              </div>
            </form>

            {/* Quick Actions Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              <button
                onClick={onOpenOcr}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-accent-500 to-primary-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-accent-500/20 hover:scale-105 transition flex items-center gap-2"
              >
                <FileText className="w-4 h-4" />
                {t('hero.btnUploadPrescription', 'رفع روشتة بالذكاء الاصطناعي')}
              </button>
              <button
                onClick={onOpenVoice}
                className="px-5 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm hover:border-red-400 hover:text-red-600 transition flex items-center gap-2 shadow-sm"
              >
                <Mic className="w-4 h-4 text-red-500 animate-pulse" />
                {t('hero.btnVoiceSearch', 'البحث والطلب الصوتي')}
              </button>
              <button
                onClick={onOpenAiAssistant}
                className="px-5 py-3 rounded-2xl bg-slate-900 dark:bg-slate-800 text-white font-bold text-xs sm:text-sm hover:bg-slate-800 transition flex items-center gap-2 shadow-lg"
              >
                <Bot className="w-4 h-4 text-accent-400" />
                {t('hero.btnAiAssistant', 'المساعد الطبي الذكي')}
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Startup Innovations Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {t('innovations.title', '🚀 تقنيات الرعاية الصحية والحلول المبتكرة')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {t('innovations.subtitle', 'منظومة متكاملة تهدف لتسهيل الوصول للدواء وحماية صحة المرضى')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {innovationsList.map((item, idx) => {
            const Content = (
              <div className="h-full p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex flex-col justify-between space-y-3 cursor-pointer group">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-primary-100 text-primary-700 dark:bg-primary-950 dark:text-primary-300">
                      {item.badge}
                    </span>
                    <span className="text-xs text-primary-500 font-bold group-hover:translate-x-1 transition-transform">➔</span>
                  </div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );

            return item.link ? (
              <Link key={idx} to={item.link}>{Content}</Link>
            ) : (
              <div key={idx} onClick={item.action}>{Content}</div>
            );
          })}
        </div>
      </section>

      {/* Shortage Predictor Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ShortagePredictor />
      </section>

      {/* Featured Medicines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary-500" />
              {t('medicines.title', 'الأدوية الأكثر طلباً ومقارنة الأسعار')}
            </h2>
            <p className="text-xs text-slate-500 mt-1">{t('medicines.subtitle', 'تصفح وقارن أسعار الدواء عبر مختلف الصيدليات في منطقتك')}</p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 sm:pb-0 w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition ${
                  selectedCategory === cat.id
                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-300'
                }`}
              >
                <span className="ml-1">{cat.icon}</span>
                {cat.nameAr}
              </button>
            ))}
          </div>
        </div>

        {/* Medicines Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMedicines.map((medicine) => (
            <MedicineCard
              key={medicine._id}
              medicine={medicine}
              onCompare={(med) => setCompareMedicine(med)}
            />
          ))}
        </div>
      </section>

      {/* Live Map Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <MapPin className="w-6 h-6 text-secondary-500" />
              {t('mapSection.title', 'خريطة الصيدليات المعتمدة المباشرة')}
            </h2>
            <p className="text-xs text-slate-500 mt-1">{t('mapSection.subtitle', 'خريطة تفاعلية مدعومة بـ Google Maps تحدد أقرب صيدليات لموقعك الحقيقي')}</p>
          </div>
          <Link
            to="/pharmacies"
            className="text-xs font-bold text-secondary-600 dark:text-secondary-400 hover:underline flex items-center gap-1"
          >
            {t('nav.pharmacies', 'عرض الخريطة الكاملة')} ➔
          </Link>
        </div>

        <PharmacyMap />
      </section>

      {/* Price Comparison Modal */}
      {compareMedicine && (
        <PriceCompareModal
          medicine={compareMedicine}
          onClose={() => setCompareMedicine(null)}
        />
      )}

    </div>
  );
};

export default HomePage;
