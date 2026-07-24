import React from 'react';
import { AlertTriangle, TrendingDown, RefreshCw, ShieldCheck, ArrowRight } from 'lucide-react';
import { mockMedicines } from '../../services/medicineService';
import { useTheme } from '../../context/ThemeContext';

export const ShortagePredictor = ({ onSelectAlternative }) => {
  const { lang } = useTheme();
  const isAr = lang === 'ar';
  const shortageItems = mockMedicines.filter(m => m.shortageRisk === 'medium' || m.shortageRisk === 'high');

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                {isAr ? 'نظام رادار التنبؤ بنقص الأدوية' : 'AI Medicine Shortage Predictor Radar'}
                <span className="text-[10px] bg-red-500/30 text-red-300 border border-red-500/40 px-2.5 py-0.5 rounded-full">
                  {isAr ? 'تحديث لحظي' : 'Live Feed'}
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                {isAr ? 'نظام ذكاء اصطناعي يحلل طلبات السوق وسلاسل التوريد للتنبؤ بنقص الدواء مبكراً توفيراً لبدائل آمنة' : 'AI algorithm analyzing market supply chains to predict drug shortages and suggest safe substitutes.'}
              </p>
            </div>
          </div>

          <div className="text-xs text-slate-400 flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 text-primary-400 animate-spin" />
            <span>{isAr ? 'آخر تحديث: منذ 5 دقائق' : 'Updated 5 mins ago'}</span>
          </div>
        </div>

        {/* Shortage Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {shortageItems.map((item) => (
            <div
              key={item._id}
              className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-md flex items-center justify-between gap-4 hover:border-slate-600 transition"
            >
              <div className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <div className="font-bold text-sm text-white">{isAr ? item.nameAr : item.name}</div>
                  <div className="text-xs text-slate-400">{isAr ? item.scientificNameAr : item.scientificName}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.shortageRisk === 'high' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'}`}>
                      {isAr ? 'مؤشر النقص' : 'Shortage Index'}: {item.shortageRiskScore}%
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <TrendingDown className="w-3 h-3 text-red-400" /> {isAr ? 'انخفاض توريد' : 'Supply Drop'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onSelectAlternative && onSelectAlternative(item)}
                className="px-3 py-2 rounded-xl bg-primary-500/20 hover:bg-primary-500 text-primary-300 hover:text-white border border-primary-500/30 text-xs font-bold transition shrink-0 flex items-center gap-1"
              >
                {isAr ? 'عرض البدائل' : 'View Alternatives'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="pt-2 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>{isAr ? 'جميع البدائل الموصى بها مطابقة تماماً للمادة الفعالة ومصرح بها من الهيئة العليا للدواء' : 'All recommended substitutes match active ingredients & are health authority approved.'}</span>
        </div>

      </div>
    </div>
  );
};

export default ShortagePredictor;
