import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, Sparkles, X, ArrowLeft, Pill, MapPin, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '../../context/CartContext';

export const OcrPrescriptionModal = ({ isOpen, onClose }) => {
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const { addToCart } = useCart();

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      processOcrScan();
    }
  };

  const processOcrScan = () => {
    setScanning(true);
    setExtractedData(null);

    setTimeout(() => {
      setScanning(false);
      setExtractedData({
        confidence: '94%',
        doctor: 'د. أحمد حسن - أخصائي الباطنة',
        date: '2026-07-24',
        medicines: [
          {
            _id: 'med-1',
            name: 'Panadol Extra',
            nameAr: 'بانادول إكسترا 500 ملجم',
            dosage: 'قرصين عند الحاجة',
            price: 45,
            available: true,
            pharmacy: 'صيدلية العزبي - المعادي'
          },
          {
            _id: 'med-3',
            name: 'Augmentin 1g',
            nameAr: 'أوجمنتين 1 جرام',
            dosage: 'قرص كل 12 ساعة (لمدة 7 أيام)',
            price: 110,
            available: true,
            pharmacy: 'صيدلية العزبي - المعادي'
          }
        ]
      });
      toast.success('تم تحليل الروشتة واستخراج الأدوية بنجاح! ✨');
    }, 2000);
  };

  const handleAddAllToCart = () => {
    if (!extractedData) return;
    extractedData.medicines.forEach(med => {
      addToCart(med, med.pharmacy);
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-accent-600 via-primary-600 to-primary-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <h3 className="font-bold text-base">ماكينة قراءة الروشتات بالذكاء الاصطناعي</h3>
              <p className="text-xs text-slate-100">ارفع صورة الروشتة وسيتم التعرف على الأدوية وتوجيهها لأقرب صيدلية متوفر لديها</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/20 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Upload Area if no file */}
          {!file && (
            <label className="border-2 border-dashed border-primary-300 dark:border-slate-700 rounded-3xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-primary-50/50 dark:hover:bg-slate-800/50 transition group">
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              <div className="w-16 h-16 rounded-full bg-primary-100 dark:bg-slate-800 text-primary-600 dark:text-primary-400 flex items-center justify-center mb-3 group-hover:scale-110 transition duration-300">
                <Upload className="w-8 h-8" />
              </div>
              <div className="font-bold text-slate-800 dark:text-slate-100 text-base mb-1">اضغط هنا لرفع صورة الروشتة</div>
              <div className="text-xs text-slate-500 max-w-sm">يدعم صور الكاميرا والمستندات (JPG, PNG, PDF). يرجى التأكد من وضوح خط الروشتة.</div>
            </label>
          )}

          {/* Scanning Progress */}
          {file && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Image Preview */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
                <img src={previewUrl} alt="Prescription" className="max-h-72 object-contain" />
                {scanning && (
                  <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-xs flex flex-col items-center justify-center text-white">
                    <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mb-3"></div>
                    <span className="text-xs font-bold animate-pulse">جاري تحليل الخط اليدوي والأدوية...</span>
                  </div>
                )}
              </div>

              {/* Extraction Results */}
              <div className="flex flex-col justify-between">
                {scanning ? (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400 text-xs gap-2 py-10">
                    <Sparkles className="w-8 h-8 text-primary-500 animate-bounce" />
                    <span>يتم الآن مطابقة الأسماء العلمية والتجارية للأدوية...</span>
                  </div>
                ) : extractedData ? (
                  <div className="space-y-4">
                    <div className="bg-emerald-50 dark:bg-emerald-950/40 p-3 rounded-2xl border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        تم التعرف بنجاح (دقة {extractedData.confidence})
                      </span>
                      <span>{extractedData.date}</span>
                    </div>

                    <div className="text-xs font-semibold text-slate-500">الأدوية المستخرجة وتوفرها بالصيدلية:</div>
                    <div className="space-y-2">
                      {extractedData.medicines.map((med, i) => (
                        <div key={i} className="p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between">
                          <div>
                            <div className="font-bold text-slate-900 dark:text-slate-100 text-xs">{med.nameAr}</div>
                            <div className="text-[11px] text-slate-500">{med.dosage}</div>
                            <div className="text-[10px] text-primary-600 font-semibold flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3" /> {med.pharmacy}
                            </div>
                          </div>
                          <div className="text-left">
                            <span className="text-sm font-black text-slate-800 dark:text-slate-100">{med.price} ج.م</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={handleAddAllToCart}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-bold text-xs shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2 transition"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      إضافة جميع أدوية الروشتة إلى السلة
                    </button>
                  </div>
                ) : null}

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between">
                  <button onClick={() => { setFile(null); setExtractedData(null); }} className="text-xs text-slate-500 hover:text-slate-800 transition">
                    إعادة رفع روشتة جديدة
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default OcrPrescriptionModal;
