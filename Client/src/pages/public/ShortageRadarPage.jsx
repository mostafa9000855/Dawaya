import React, { useState } from 'react';
import { AlertTriangle, TrendingDown, RefreshCw, CheckCircle2, ShieldCheck, MapPin, Search, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

const SHORTAGE_DRUGS_DATA = [
  {
    id: 's1',
    name: 'أنسولين لانجتوس 100 وحدة (Lantus Insulin)',
    category: 'علاج السكري الحرج',
    stockStatus: 'SEVERE_SHORTAGE', // SEVERE_SHORTAGE | CRITICAL | AVAILABLE
    shortageRisk: '94%',
    activeIngredient: 'Insulin Glargine',
    alternatives: [
      { name: 'Basaglar Insulin', brand: 'باساجلار أنسولين', price: '210 ج.م', stock: 'متوفر بـ 18 صيدلية', matchScore: '99%' },
      { name: 'Toujeo Solostar', brand: 'توجيو سولوستار', price: '245 ج.م', stock: 'متوفر بـ 12 صيدلية', matchScore: '96%' },
    ],
  },
  {
    id: 's2',
    name: 'كونكور 5 ملجم (Concor 5mg)',
    category: 'ضغط الدم والقلب',
    stockStatus: 'CRITICAL',
    shortageRisk: '78%',
    activeIngredient: 'Bisoprolol Fumarate',
    alternatives: [
      { name: 'Bisotec 5mg', brand: 'بيسوتيك 5 ملجم', price: '42 ج.م', stock: 'متوفر بـ 45 صيدلية', matchScore: '100%' },
      { name: 'Lodoz 5mg', brand: 'لودوز 5 ملجم', price: '54 ج.م', stock: 'متوفر بـ 30 صيدلية', matchScore: '98%' },
    ],
  },
  {
    id: 's3',
    name: 'أوجمنتين 1 جرام (Augmentin 1g)',
    category: 'مضاد حيوي شديد المفعول',
    stockStatus: 'CRITICAL',
    shortageRisk: '65%',
    activeIngredient: 'Amoxicillin + Clavulanic Acid',
    alternatives: [
      { name: 'Hibiotic 1g', brand: 'هايبايوتك 1 جرام', price: '75 ج.م', stock: 'متوفر بـ 62 صيدلية', matchScore: '100%' },
      { name: 'Curam 1g', brand: 'كيورام 1 جرام', price: '82 ج.م', stock: 'متوفر بـ 50 صيدلية', matchScore: '100%' },
    ],
  },
];

export const ShortageRadarPage = () => {
  const [selectedDrug, setSelectedDrug] = useState(SHORTAGE_DRUGS_DATA[0]);
  const [reserveModal, setReserveModal] = useState(false);

  const handleReserve = (altName) => {
    toast.success(`تم حجز بديل "${altName}" بنجاح! كود الحجز (RSV-${Math.floor(100000 + Math.random() * 900000)}) 🎉`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-300 text-xs font-bold mb-2">
          <AlertTriangle className="w-3.5 h-3.5" /> رادار نواقص الدواء والبدائل الذكية
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">رادار التنبؤ بالنواقص وحجز البدائل</h1>
        <p className="text-sm text-slate-500">منظومة ذكية ترصد نقص الأدوية وتوفر بدائل كيميائية معتمدة بنفس المادة الفعالة مع إمكانية الحجز المباشر</p>
      </div>

      {/* Radar Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Shortage Drugs List */}
        <div className="space-y-4">
          <h2 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            🚨 قائمة النواقص المرصودة حالياً
          </h2>

          <div className="space-y-3">
            {SHORTAGE_DRUGS_DATA.map((drug) => (
              <div
                key={drug.id}
                onClick={() => setSelectedDrug(drug)}
                className={`p-4 rounded-3xl border transition-all cursor-pointer space-y-2 ${
                  selectedDrug.id === drug.id
                    ? 'border-amber-500 bg-amber-50/40 dark:bg-amber-950/30 ring-2 ring-amber-500/20 shadow-lg'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-amber-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-black text-sm text-slate-900 dark:text-white">{drug.name}</h3>
                    <p className="text-xs text-slate-400">{drug.category}</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300">
                    نقص {drug.shortageRisk}
                  </span>
                </div>

                <div className="text-[11px] text-slate-500 flex items-center justify-between border-t border-slate-100 dark:border-slate-700/60 pt-2">
                  <span>المادة الفعالة: {drug.activeIngredient}</span>
                  <span className="text-amber-600 font-bold">عرض البدائل ➔</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alternatives Inspector */}
        <div className="lg:col-span-2 space-y-6">

          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
              <div>
                <span className="text-xs text-slate-400 font-semibold">الدواء الناقص المحدد:</span>
                <h2 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">{selectedDrug.name}</h2>
                <span className="text-xs text-primary-600 dark:text-primary-400 font-bold">المادة الفعالة: {selectedDrug.activeIngredient}</span>
              </div>

              <div className="text-right">
                <div className="text-2xl font-black text-red-500">{selectedDrug.shortageRisk}</div>
                <div className="text-[10px] text-slate-400">مؤشر عجز المخزون</div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-emerald-500" /> البدائل المكافئة المتوفرة في الصيدليات القريبة
              </h3>

              <div className="space-y-3">
                {selectedDrug.alternatives.map((alt, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">{alt.brand}</span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                          تطابق المادة الفعالة: {alt.matchScore}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{alt.name} — السعر: <span className="font-bold text-slate-700 dark:text-slate-200">{alt.price}</span></p>
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {alt.stock}
                      </p>
                    </div>

                    <button
                      onClick={() => handleReserve(alt.brand)}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition shrink-0"
                    >
                      🛒 حجز البديل فوراً
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Scientific Guarantee */}
            <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 text-xs text-blue-700 dark:text-blue-300 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-blue-500 shrink-0" />
              <span>جميع البدائل المعروضة مطابقة تماماً كيميائياً في المادة الفعالة والتركيز ومعتمدة من الهيئة المصرية للدواء.</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ShortageRadarPage;
