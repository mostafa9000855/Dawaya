import React, { useState } from 'react';
import { CreditCard, Upload, CheckCircle2, ShieldCheck, Sparkles, FileText, ArrowRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const InsuranceCoveragePage = () => {
  const [provider, setProvider] = useState('BUPA');
  const [cardNumber, setCardNumber] = useState('982-12948-AX');
  const [calculating, setCalculating] = useState(false);
  const [coverageData, setCoverageData] = useState(null);

  const providers = [
    { id: 'BUPA', name: 'بوبا العالمية (Bupa Egypt)', logo: '🏥' },
    { id: 'AXA', name: 'أكسا للتأمين (AXA Health)', logo: '🛡️' },
    { id: 'METLIFE', name: 'متلايف (MetLife)', logo: '🌐' },
    { id: 'GLOBEMED', name: 'جلوب ميد (GlobeMed)', logo: '🔷' },
    { id: 'NEXTCARE', name: 'نكست كير (NMC NextCare)', logo: '💚' },
  ];

  const handleCalculate = () => {
    setCalculating(true);
    setCoverageData(null);

    setTimeout(() => {
      setCalculating(false);
      setCoverageData({
        coveragePercent: 85,
        patientCopayPercent: 15,
        sampleCartTotal: 450, // EGP
        insurancePays: 382.5, // EGP
        patientPays: 67.5, // EGP
        preApprovalStatus: 'APPROVED_AUTOMATIC',
        policyClass: 'الفئة الذهبية (Gold Class A)',
      });
      toast.success('تم حساب التغطية التأمينية بنجاح!');
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-300 text-xs font-bold mb-2">
          <CreditCard className="w-3.5 h-3.5" /> حاسبة التأمين الطبي والموافقات المباشرة
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">فحص وتغطية بطاقات التأمين الطبي</h1>
        <p className="text-sm text-slate-500">ارفع بطاقة التأمين الخاصة بك واعرف نسبة تغطية الأدوية والمبلغ المتبقي فوراً</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Input Form */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-5">
          <h2 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            💳 اختيار شركة التأمين الطبي
          </h2>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500">الشركة المؤمِنة</label>
            <div className="space-y-2">
              {providers.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setProvider(p.id)}
                  className={`w-full text-right p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-between ${
                    provider === p.id
                      ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 ring-2 ring-blue-500/20'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{p.logo}</span>
                    <span>{p.name}</span>
                  </span>
                  {provider === p.id && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-500">رقم الكارت / رقم البوليصة</label>
            <input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm font-mono dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="مثال: 982-12948-AX"
            />
          </div>

          <button
            onClick={handleCalculate}
            disabled={calculating}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-accent-600 hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-blue-500/20 transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {calculating ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> جاري الاستعلام من شبكة التأمين...</>
            ) : (
              <><Sparkles className="w-4 h-4" /> استعلام وتطبيق نسبة التغطية</>
            )}
          </button>
        </div>

        {/* Results Panel */}
        <div className="space-y-6">
          {coverageData ? (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-5 animate-fade-in">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
                <div>
                  <span className="text-[11px] text-slate-400 font-bold">فئة البوليصة</span>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{coverageData.policyClass}</h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                  موافقة فورية تلقائية ✓
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800">
                  <span className="text-xs font-bold text-emerald-600 block">تتحمله شركة التأمين ({coverageData.coveragePercent}%)</span>
                  <span className="text-xl font-black text-emerald-700 dark:text-emerald-300">{coverageData.insurancePays} ج.م</span>
                </div>
                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                  <span className="text-xs font-bold text-blue-600 block">يدفعه المريض ({coverageData.patientCopayPercent}%)</span>
                  <span className="text-xl font-black text-blue-700 dark:text-blue-300">{coverageData.patientPays} ج.م</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <span>إجمالي سعر الأدوية:</span>
                  <span className="font-bold">{coverageData.sampleCartTotal} ج.م</span>
                </div>
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>خصم التأمين المباشر:</span>
                  <span>- {coverageData.insurancePays} ج.م</span>
                </div>
              </div>

              <button
                onClick={() => toast.success('تم ربط بطاقة التأمين بحسابك وسلة المشتريات 🛒')}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-lg transition"
              >
                🛒 استخدام التأمين للشراء الآن
              </button>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-xl text-center space-y-3 min-h-[300px] flex flex-col items-center justify-center">
              <CreditCard className="w-12 h-12 text-slate-300 dark:text-slate-600" />
              <p className="font-extrabold text-slate-500 text-sm">أدخل رقم الكارت واضغط استعلام</p>
              <p className="text-xs text-slate-400">سيتم تطبيق الخصم والموافقة التلقائية المباشرة على الأدوية</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default InsuranceCoveragePage;
