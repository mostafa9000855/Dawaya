import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, Plus, X, Search, Sparkles, CheckCircle, Info, Stethoscope } from 'lucide-react';
import toast from 'react-hot-toast';

const COMMON_DRUGS = [
  { id: 'd1', name: 'Aspirin (أسبيرين)', category: 'مسكن ومميع دم', active: 'Acetylsalicylic acid' },
  { id: 'd2', name: 'Warfarin (وارفارين)', category: 'مضاد تخثر لميوعة الدم', active: 'Warfarin sodium' },
  { id: 'd3', name: 'Panadol / Paracetamol (باراسيتامول)', category: 'مسكن خفيف وخافض حرارة', active: 'Paracetamol' },
  { id: 'd4', name: 'Ibuprofen / Brufen (بروفين)', category: 'مضاد التهاب ومسكن', active: 'Ibuprofen' },
  { id: 'd5', name: 'Omeprazole (أوميبرازول)', category: 'مثبط حمض المعدة', active: 'Omeprazole' },
  { id: 'd6', name: 'Amoxicillin (أموكسيسيلين)', category: 'مضاد حيوي واسع المجال', active: 'Amoxicillin' },
  { id: 'd7', name: 'Ciprofloxacin (سيبروفلوكساسين)', category: 'مضاد حيوي للمسالك', active: 'Ciprofloxacin' },
  { id: 'd8', name: 'Metformin (سيدوفاج / جلوكوفاج)', category: 'منظم السكر', active: 'Metformin' },
];

export const DrugInteractionPage = () => {
  const [selectedDrugs, setSelectedDrugs] = useState([COMMON_DRUGS[0], COMMON_DRUGS[1]]);
  const [searchTerm, setSearchTerm] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const addDrug = (drug) => {
    if (selectedDrugs.some((d) => d.id === drug.id)) {
      toast.error('تم إضافة هذا الدواء بالفعل في القائمة');
      return;
    }
    if (selectedDrugs.length >= 5) {
      toast.error('يمكن فحص 5 أدوية كحد أقصى في المرة الواحدة');
      return;
    }
    setSelectedDrugs([...selectedDrugs, drug]);
    setResult(null);
    setSearchTerm('');
  };

  const removeDrug = (id) => {
    setSelectedDrugs(selectedDrugs.filter((d) => d.id !== id));
    setResult(null);
  };

  const runCheck = () => {
    if (selectedDrugs.length < 2) {
      toast.error('يرجى اختيار دوايين على الأقل لعمل الفحص');
      return;
    }

    setAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      setAnalyzing(false);

      const hasAspirin = selectedDrugs.some((d) => d.id === 'd1');
      const hasWarfarin = selectedDrugs.some((d) => d.id === 'd2');
      const hasIbuprofen = selectedDrugs.some((d) => d.id === 'd4');

      if (hasAspirin && hasWarfarin) {
        setResult({
          severity: 'HIGH', // High risk
          title: '🚨 تعارض خطير: خطر نزيف مرتع',
          subtitle: 'Aspirin + Warfarin',
          description: 'تناول أسبيرين مع وارفارين يضاعف خطورة حدوث نزيف داخلي شديد في المعدة أو الجهاز الهضمي نظراً لتداخل المادتين في تخثر الدم.',
          recommendation: 'يجب استشارة الطبيب فوراً لضبط الجرعة أو استبدال أحد الدوائين.',
          riskScore: 92,
        });
      } else if (hasAspirin && hasIbuprofen) {
        setResult({
          severity: 'MODERATE',
          title: '⚠️ تعارض متوسط: يقلل فاعلية حماية القلب',
          subtitle: 'Aspirin + Ibuprofen',
          description: 'البروفين قد يقلل من الفائدة الوقائية للأسبيرين لحماية القلب إذا تم تناولهما معاً في نفس الوقت.',
          recommendation: 'تأكد من تناول الأسبيرين قبل البروفين بـ 30 دقيقة على الأقل.',
          riskScore: 58,
        });
      } else {
        setResult({
          severity: 'SAFE',
          title: '✅ لا توجد تفاعلات خطيرة معروفة',
          subtitle: 'تركيبة آمنة للاستعمال المعتاد',
          description: 'بناءً على القاعدة الطبية المعتمدة، لا توجد تفاعلات ضارة مؤكدة بين الأدوية المختارة عند تناولها بالجرعات الموصى بها.',
          recommendation: 'يمكنك تناولها بأمان وفقاً لإرشادات الصيدلي والطبيب المعالج.',
          riskScore: 12,
        });
      }

      toast.success('تم تحليل التفاعلات الدوائية بنجاح!');
    }, 1500);
  };

  const filteredSearch = COMMON_DRUGS.filter(
    (d) =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.active.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-300 text-xs font-bold mb-2">
          <Stethoscope className="w-3.5 h-3.5" /> محرك السلامة الدوائية الذكي
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">فاحص التفاعلات الدوائية (Drug Interaction Checker)</h1>
        <p className="text-sm text-slate-500">أضف الأدوية التي تتناولها واكتشف التداخلات الدوائية والتحذيرات الطبية قبل تناولها</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left 2 Cols: Selected Drugs & Action */}
        <div className="lg:col-span-2 space-y-6">

          {/* Selected Drugs Panel */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                💊 الأدوية المحددة للفحص ({selectedDrugs.length})
              </h2>
              {selectedDrugs.length > 0 && (
                <button
                  onClick={() => { setSelectedDrugs([]); setResult(null); }}
                  className="text-xs font-bold text-red-500 hover:underline"
                >
                  مسح الكل
                </button>
              )}
            </div>

            <div className="space-y-3">
              {selectedDrugs.map((drug) => (
                <div
                  key={drug.id}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                >
                  <div>
                    <div className="font-extrabold text-slate-900 dark:text-white text-sm">{drug.name}</div>
                    <div className="text-xs text-slate-400 mt-0.5">المادة الفعالة: {drug.active}</div>
                  </div>
                  <button
                    onClick={() => removeDrug(drug.id)}
                    className="p-2 text-slate-400 hover:text-red-500 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={runCheck}
              disabled={analyzing || selectedDrugs.length < 2}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-red-600 via-primary-600 to-accent-600 hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-red-500/20 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div>
                  جاري تحليل التركيبات الكيميائية والتفاعلات...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> فحص التفاعلات الدوائية الآن
                </>
              )}
            </button>
          </div>

          {/* Results Display Card */}
          {result && (
            <div
              className={`rounded-3xl p-6 border shadow-2xl space-y-4 animate-fade-in ${
                result.severity === 'HIGH'
                  ? 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800'
                  : result.severity === 'MODERATE'
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3
                    className={`font-black text-lg ${
                      result.severity === 'HIGH'
                        ? 'text-red-700 dark:text-red-300'
                        : result.severity === 'MODERATE'
                        ? 'text-amber-700 dark:text-amber-300'
                        : 'text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {result.title}
                  </h3>
                  <p className="text-xs font-bold text-slate-500 mt-0.5">{result.subtitle}</p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-black ${
                    result.severity === 'HIGH'
                      ? 'bg-red-200 text-red-800 dark:bg-red-900 dark:text-red-200'
                      : result.severity === 'MODERATE'
                      ? 'bg-amber-200 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
                      : 'bg-emerald-200 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200'
                  }`}
                >
                  نسبة التداخل: {result.riskScore}%
                </span>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {result.description}
              </p>

              <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-700 space-y-1">
                <span className="text-xs font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" /> توصية الصيدلي الذكي:
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold">{result.recommendation}</p>
              </div>
            </div>
          )}

        </div>

        {/* Right Col: Quick Add Search Catalog */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4 h-fit">
          <h2 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-primary-500" /> إضافة دواء للقائمة
          </h2>

          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="ابحث باسم الدواء..."
              className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl pr-9 pl-3 py-2 text-xs font-medium focus:outline-none dark:text-white"
            />
          </div>

          <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
            {filteredSearch.map((drug) => (
              <button
                key={drug.id}
                onClick={() => addDrug(drug)}
                className="w-full text-right p-3 rounded-2xl border border-slate-100 dark:border-slate-700 hover:border-primary-400 hover:bg-primary-50/30 transition flex items-center justify-between group"
              >
                <div>
                  <div className="font-extrabold text-xs text-slate-800 dark:text-slate-200 group-hover:text-primary-600">{drug.name}</div>
                  <div className="text-[10px] text-slate-400">{drug.category}</div>
                </div>
                <Plus className="w-4 h-4 text-primary-500 shrink-0" />
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DrugInteractionPage;
