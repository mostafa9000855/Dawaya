import React, { useState, useEffect } from 'react';
import { Truck, CheckCircle2, ShieldCheck, Star, Sparkles, TrendingUp } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const MOCK_ACTIVITIES = [
  {
    id: 1,
    icon: <Truck className="w-3.5 h-3.5 text-emerald-400" />,
    textAr: '🚚 تم تسليم طلب #DWY-8921 في المعادي خلال 18 دقيقة',
    textEn: '🚚 Order #DWY-8921 delivered in Maadi in 18 minutes',
  },
  {
    id: 2,
    icon: <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />,
    textAr: '💳 تم تطبيق خصم تأمين Bupa بنسبة 85% لطلب جديد',
    textEn: '💳 85% Bupa Insurance Copay applied to new order',
  },
  {
    id: 3,
    icon: <CheckCircle2 className="w-3.5 h-3.5 text-accent-400" />,
    textAr: '💊 د. سمر من صيدلية العزبي وافقت على مراجعة روشتة للتو',
    textEn: '💊 Dr. Samar from El-Ezaby just verified a prescription',
  },
  {
    id: 4,
    icon: <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />,
    textAr: '⭐ تقييم 5/5 جديد لصيدلية سيف - الزمالك (سرعة التوصيل)',
    textEn: '⭐ New 5/5 review for Seif Pharmacy - Zamalek',
  },
];

export const LiveActivityTicker = () => {
  const { lang } = useTheme();
  const isAr = lang === 'ar';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MOCK_ACTIVITIES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const item = MOCK_ACTIVITIES[index];

  return (
    <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800 flex items-center justify-between overflow-hidden">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-medium animate-fade-in shrink-0">
          <span className="inline-flex items-center gap-1 text-emerald-400 text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-800/80">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            LIVE
          </span>
          <span className="text-slate-300 font-semibold">{isAr ? item.textAr : item.textEn}</span>
        </div>

        <div className="hidden md:flex items-center gap-4 text-[11px] text-slate-400 shrink-0">
          <span>⚡ متوسط سرعة التوصيل: <strong className="text-white">22 دقيقة</strong></span>
          <span>•</span>
          <span>🛡️ صيدليات مرخّصة: <strong className="text-emerald-400">100%</strong></span>
        </div>
      </div>
    </div>
  );
};

export default LiveActivityTicker;
