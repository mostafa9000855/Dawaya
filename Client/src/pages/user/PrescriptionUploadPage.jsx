import React, { useState, useRef } from 'react';
import { Upload, Image, X, CheckCircle, FileText, Sparkles, Camera, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const DRUG_EXTRACTION_DEMO = [
  { name: 'باناكول 500mg', nameAr: 'باناكول', qty: '2 مرات يومياً', dosage: '500 ملجم', available: true },
  { name: 'أوميبرازول 20mg', nameAr: 'أوميبرازول', qty: 'مرة يومياً قبل الفطار', dosage: '20 ملجم', available: true },
  { name: 'أموكسيسيلين 500mg', nameAr: 'أموكسيسيلين', qty: 'كل 8 ساعات', dosage: '500 ملجم', available: false },
];

export const PrescriptionUploadPage = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [medicines, setMedicines] = useState([]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef();

  const handleFileChange = (selectedFile) => {
    if (!selectedFile) return;
    if (!selectedFile.type.startsWith('image/') && selectedFile.type !== 'application/pdf') {
      toast.error('يرجى رفع صورة أو ملف PDF فقط');
      return;
    }
    setFile(selectedFile);
    setScanned(false);
    setMedicines([]);
    if (selectedFile.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => setPreview(e.target.result);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    handleFileChange(dropped);
  };

  const handleScan = () => {
    if (!file) {
      toast.error('يرجى رفع الروشتة أولاً');
      return;
    }
    setScanning(true);
    setScanned(false);
    setMedicines([]);
    // Simulate AI OCR with 2s delay
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
      setMedicines(DRUG_EXTRACTION_DEMO);
      toast.success('✅ تم استخراج الأدوية من الروشتة بنجاح!');
    }, 2000);
  };

  const handleOrder = () => {
    const available = medicines.filter(m => m.available);
    if (!available.length) {
      toast.error('لا توجد أدوية متاحة حاليًا');
      return;
    }
    toast.success(`تم إضافة ${available.length} أدوية للسلة بنجاح 🛒`, { duration: 3000 });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Page Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-50 dark:bg-accent-950/40 border border-accent-200 dark:border-accent-800 text-accent-700 dark:text-accent-300 text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5" /> مدعوم بالذكاء الاصطناعي
        </div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">رفع الروشتة الطبية</h1>
        <p className="text-sm text-slate-500">ارفع روشتتك الطبية وسنستخرج الأدوية تلقائياً ونحضرها لك فوراً</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Upload Zone */}
        <div className="space-y-4">
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
            className={`relative cursor-pointer rounded-3xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center min-h-[280px] gap-4 ${
              dragOver
                ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-950/20 scale-[1.02]'
                : file
                ? 'border-emerald-400 bg-emerald-50/30 dark:bg-emerald-950/10'
                : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50 hover:border-primary-400 hover:bg-primary-50/20'
            }`}
          >
            {preview ? (
              <div className="relative w-full h-full">
                <img src={preview} alt="prescription preview" className="w-full h-64 object-contain rounded-2xl p-2" />
                <button
                  onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); setScanned(false); setMedicines([]); }}
                  className="absolute top-3 left-3 bg-red-500 hover:bg-red-600 text-white w-7 h-7 rounded-full flex items-center justify-center shadow-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="text-center space-y-3 p-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto shadow-lg shadow-primary-500/30">
                  {file ? <CheckCircle className="w-8 h-8 text-white" /> : <Upload className="w-8 h-8 text-white" />}
                </div>
                {file ? (
                  <div>
                    <p className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">{file.name}</p>
                    <p className="text-xs text-slate-400">تم رفع الملف بنجاح — اضغط لتحليل الروشتة</p>
                  </div>
                ) : (
                  <div>
                    <p className="font-extrabold text-slate-700 dark:text-slate-300 text-sm">اسحب الروشتة هنا أو انقر للاختيار</p>
                    <p className="text-xs text-slate-400 mt-1">يدعم: JPG، PNG، PDF بحد أقصى 10 ميجابايت</p>
                  </div>
                )}
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,application/pdf"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files[0])}
          />

          <div className="flex gap-3">
            <button
              onClick={() => fileInputRef.current.click()}
              className="flex-1 py-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-sm hover:border-primary-400 hover:text-primary-600 transition flex items-center justify-center gap-2"
            >
              <Image className="w-4 h-4" /> اختر صورة
            </button>
            <button
              onClick={handleScan}
              disabled={scanning || !file}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-extrabold text-sm shadow-xl shadow-primary-500/25 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {scanning ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> يجري التحليل...</>
              ) : (
                <><Sparkles className="w-4 h-4" /> تحليل الروشتة بالذكاء الاصطناعي</>
              )}
            </button>
          </div>

          {/* Scanning Progress */}
          {scanning && (
            <div className="bg-primary-50 dark:bg-primary-950/30 border border-primary-200 dark:border-primary-800 rounded-2xl p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Loader2 className="w-5 h-5 text-primary-500 animate-spin" />
                <span className="text-sm font-bold text-primary-700 dark:text-primary-300">جاري تحليل الروشتة بالذكاء الاصطناعي...</span>
              </div>
              <div className="space-y-1.5">
                {['🔍 التعرف البصري على النص', '💊 تحديد أسماء الأدوية', '⚖️ استخراج الجرعات والمواعيد'].map((step, i) => (
                  <div key={i} className="text-xs text-primary-600 dark:text-primary-400 flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${i === 0 ? 'bg-primary-500' : i === 1 ? 'bg-accent-500' : 'bg-emerald-500'}`}></div>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results Panel */}
        <div className="space-y-4">
          {scanned && medicines.length > 0 ? (
            <>
              <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <div>
                  <p className="font-extrabold text-emerald-700 dark:text-emerald-300 text-sm">تم استخراج الأدوية بنجاح!</p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400">تم التعرف على {medicines.length} دواء من الروشتة الطبية</p>
                </div>
              </div>

              <div className="space-y-3">
                {medicines.map((med, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 flex items-center gap-4 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-100 to-accent-100 dark:from-primary-900 dark:to-accent-900 flex items-center justify-center flex-shrink-0">
                      <span className="text-lg">💊</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-extrabold text-slate-900 dark:text-white text-sm">{med.nameAr}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{med.dosage} — {med.qty}</div>
                    </div>
                    <div className={`px-2.5 py-1 rounded-full text-[10px] font-black ${
                      med.available
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400'
                    }`}>
                      {med.available ? 'متاح ✓' : 'غير متاح'}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleOrder}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition flex items-center justify-center gap-2"
              >
                🛒 إضافة المتاحة للسلة وطلب التوصيل
              </button>
            </>
          ) : (
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl p-8 text-center space-y-4 min-h-[280px] flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                <FileText className="w-8 h-8 text-slate-400" />
              </div>
              <div>
                <p className="font-extrabold text-slate-500 text-sm">لا توجد نتائج بعد</p>
                <p className="text-xs text-slate-400 mt-1">ارفع الروشتة واضغط تحليل لاستخراج الأدوية تلقائياً</p>
              </div>
            </div>
          )}

          {/* How It Works */}
          <div className="bg-gradient-to-br from-accent-50 to-primary-50 dark:from-accent-950/20 dark:to-primary-950/20 rounded-2xl p-4 border border-accent-100 dark:border-accent-900 space-y-2">
            <p className="font-extrabold text-slate-700 dark:text-slate-300 text-xs mb-2">كيف يعمل التحليل الذكي؟</p>
            {[
              '📸 ارفع صورة الروشتة أو ملف PDF',
              '🤖 يتعرف الذكاء الاصطناعي على خط الطبيب وأسماء الأدوية',
              '💊 يستخرج الجرعات والمواعيد والكميات تلقائياً',
              '🏥 يبحث عن توافر الأدوية في أقرب صيدليات إليك',
            ].map((step, i) => (
              <div key={i} className="text-xs text-slate-600 dark:text-slate-400">{step}</div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default PrescriptionUploadPage;
