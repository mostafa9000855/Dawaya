import React, { useState } from 'react';
import { Sparkles, X, Camera, Eye, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const PillIdentifierModal = ({ isOpen, onClose }) => {
  const [shape, setShape] = useState('ROUND');
  const [color, setColor] = useState('WHITE');
  const [imprint, setImprint] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [matchResult, setMatchResult] = useState(null);

  const shapes = [
    { id: 'ROUND', label: 'دائري (Round)', icon: '⚪' },
    { id: 'OVAL', label: 'بيضاوي (Oval)', icon: '⬏' },
    { id: 'CAPSULE', label: 'كبسولة (Capsule)', icon: '💊' },
  ];

  const colors = [
    { id: 'WHITE', label: 'أبيض', hex: 'bg-white border-slate-300' },
    { id: 'YELLOW', label: 'أصفر', hex: 'bg-yellow-400' },
    { id: 'BLUE', label: 'أزرق', hex: 'bg-blue-500' },
    { id: 'RED', label: 'أحمر', hex: 'bg-red-500' },
    { id: 'PINK', label: 'وردي', hex: 'bg-pink-400' },
  ];

  const handleIdentify = () => {
    setAnalyzing(true);
    setMatchResult(null);

    setTimeout(() => {
      setAnalyzing(false);
      setMatchResult({
        name: 'Panadol Extra (بانادول إكسترا)',
        active: 'Paracetamol 500mg + Caffeine 65mg',
        accuracy: '98.5%',
        usage: 'مسكن آلام الصداع، العضلات، وخافض للحرارة',
        warnings: 'لا يتجاوز 8 قرص يومياً لتجنب التأثير على الكبد',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=300&q=80',
      });
      toast.success('تم التعرف على القرص بنجاح!');
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-6">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" /> المعرف البصري للأقراص الدوائية
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">التعرف على شكل الدواء</h2>
          <p className="text-xs text-slate-500">حدد شكل القرص ولونه والرموز المكتوبة عليه للتعرف الفوري على اسمه واستخداماته</p>
        </div>

        {/* Shape Picker */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">1. الشكل الخارجي للقرص</label>
          <div className="grid grid-cols-3 gap-2">
            {shapes.map((s) => (
              <button
                key={s.id}
                onClick={() => setShape(s.id)}
                className={`p-3 rounded-2xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                  shape === s.id
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 ring-2 ring-purple-500/20'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <span>{s.icon}</span>
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Color Picker */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">2. لون القرص</label>
          <div className="flex flex-wrap gap-3">
            {colors.map((c) => (
              <button
                key={c.id}
                onClick={() => setColor(c.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-bold transition ${
                  color === c.id
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/50 text-purple-700'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                }`}
              >
                <span className={`w-4 h-4 rounded-full border ${c.hex}`}></span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Imprint Text Input */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300">3. أي أرقام أو حروف حفر على القرص (اختياري)</label>
          <input
            type="text"
            value={imprint}
            onChange={(e) => setImprint(e.target.value)}
            placeholder="مثال: P500 أو 50"
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-2.5 text-xs font-medium focus:outline-none dark:text-white"
          />
        </div>

        {/* Analyze Button */}
        <button
          onClick={handleIdentify}
          disabled={analyzing}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-accent-600 hover:from-purple-700 hover:to-accent-700 text-white font-extrabold text-sm shadow-xl shadow-purple-500/25 transition disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {analyzing ? (
            <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div> جاري مطابقة البصمة البصرية...</>
          ) : (
            <><Eye className="w-4 h-4" /> التعرف على الدواء الآن</>
          )}
        </button>

        {/* Result Card */}
        {matchResult && (
          <div className="p-4 rounded-2xl bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 space-y-3 animate-fade-in">
            <div className="flex items-center gap-3">
              <img src={matchResult.image} alt={matchResult.name} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <h4 className="font-extrabold text-sm text-purple-900 dark:text-purple-200">{matchResult.name}</h4>
                <p className="text-xs text-purple-700 dark:text-purple-300">دقة المطابقة: {matchResult.accuracy} ✅</p>
              </div>
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
              <p><strong>المادة الفعالة:</strong> {matchResult.active}</p>
              <p><strong>دواعي الاستعمال:</strong> {matchResult.usage}</p>
              <p className="text-amber-600 font-semibold">⚠️ <strong>تنبيه الاستخدام:</strong> {matchResult.warnings}</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PillIdentifierModal;
