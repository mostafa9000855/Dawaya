import React, { useState, useEffect } from 'react';
import { Phone, Clock, ShieldCheck, CheckCircle2, Navigation, MapPin, Truck, AlertCircle } from 'lucide-react';
import PharmacyMap from '../../components/map/PharmacyMap';
import toast from 'react-hot-toast';

export const LiveOrderTrackingPage = () => {
  const [orderStep, setOrderStep] = useState(3); // 1: Confirmed, 2: Packing, 3: On The Way, 4: Delivered
  const [driverPos, setDriverPos] = useState({ lat: 29.9652, lng: 31.2619 });
  const [eta, setEta] = useState(14); // minutes

  // Simulate live driver movement towards patient
  useEffect(() => {
    const timer = setInterval(() => {
      setDriverPos((prev) => ({
        lat: prev.lat - 0.0003,
        lng: prev.lng - 0.0003,
      }));
      setEta((prev) => (prev > 1 ? prev - 1 : 1));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const steps = [
    { id: 1, title: 'تم تأكيد الطلب', desc: 'صيدلية العزبي المعادي' },
    { id: 2, title: 'جاري التجهيز', desc: 'مراجعة الأدوية والروشتة' },
    { id: 3, title: 'في الطريق إليك', desc: 'مندوب التوصيل في الطريق' },
    { id: 4, title: 'تم التسليم', desc: 'تسليم الدواء وصرف الفاتورة' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-300 text-xs font-bold mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> تتبع مباشر لحظي
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">تتبع طلب الدواء الخاص بك</h1>
          <p className="text-xs text-slate-500 font-mono mt-1">رقم الطلب: #DWY-98234-EG</p>
        </div>

        <div className="bg-white dark:bg-slate-800 px-5 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-md text-center">
          <span className="text-[10px] text-slate-400 font-bold block">الوقت المتبقي للوصول</span>
          <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{eta} دقيقة</span>
        </div>
      </div>

      {/* Pipeline Status Stepper */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {steps.map((step) => {
            const isDone = step.id <= orderStep;
            const isCurrent = step.id === orderStep;
            return (
              <div
                key={step.id}
                className={`p-4 rounded-2xl border transition ${
                  isCurrent
                    ? 'border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/30 ring-2 ring-emerald-500/20'
                    : isDone
                    ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/10'
                    : 'border-slate-200 dark:border-slate-700 opacity-50'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${
                      isDone ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                    }`}
                  >
                    {isDone ? '✓' : step.id}
                  </div>
                  <span className="font-extrabold text-xs text-slate-900 dark:text-white">{step.title}</span>
                </div>
                <p className="text-[11px] text-slate-500">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Map & Driver Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Live Map Display */}
        <div className="lg:col-span-2 space-y-4">
          <PharmacyMap
            pharmacies={[
              {
                _id: 'driver-ph',
                nameAr: '🚴 مندوب التوصيل: كابتن كمال مصطفى',
                addressAr: 'متحرك باتجاه شارع 9، المعادي',
                phone: '+201099887766',
                location: driverPos,
                isOpen24: true,
                rating: 4.9,
                image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
              },
            ]}
          />
        </div>

        {/* Driver Details Card */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-5">
            <h2 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              🚴 بيانات مندوب التوصيل
            </h2>

            <div className="flex items-center gap-4">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80"
                alt="Driver"
                className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500 shadow-md"
              />
              <div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">كابتن كمال مصطفى</h3>
                <p className="text-xs text-slate-400">صيدلية العزبي - المعادي</p>
                <div className="inline-flex items-center gap-1 text-xs text-amber-500 font-bold mt-1">
                  ★ 4.9 (128 تقييم)
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700 text-xs">
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>مركبة التوصيل:</span>
                <span className="font-bold">دراجة نارية (مجهزة تبريد)</span>
              </div>
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>حالة التبريد للدواء:</span>
                <span className="font-bold text-emerald-600">محفوظة في درجة 4°C ❄️</span>
              </div>
            </div>

            <button
              onClick={() => toast.success('جاري الاتصال بمندوب التوصيل... 📞')}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" /> الاتصال بمندوب التوصيل
            </button>
          </div>

          {/* Safety Guarantee */}
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
            <span>جميع شحنات الأدوية مغلفة بإحكام ومعقمة لمنع التلوث أثناء التوصيل.</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LiveOrderTrackingPage;
