import React from 'react';
import { X, MapPin, Phone, Clock, ShoppingBag, CheckCircle, AlertCircle, ArrowLeftRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export const PriceCompareModal = ({ medicine, isOpen, onClose }) => {
  const { addToCart } = useCart();
  if (!isOpen || !medicine) return null;

  const pharmacyOptions = medicine.stocks || [
    { pharmacyName: 'صيدلية العزبي - المعادي', price: medicine.price, inStock: true, distance: '0.8 كم', deliveryTime: '20-30 دقيقة' },
    { pharmacyName: 'صيدلية سيف - الزمالك', price: medicine.price - 2, inStock: true, distance: '2.1 كم', deliveryTime: '35-45 دقيقة' },
    { pharmacyName: 'صيدلية الرعاية - مصر الجديدة', price: medicine.price, inStock: false, distance: '4.5 كم', deliveryTime: 'غير متوفر' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={medicine.image} alt={medicine.nameAr} className="w-12 h-12 rounded-xl object-cover border-2 border-white/40" />
            <div>
              <div className="font-extrabold text-base flex items-center gap-2">
                مقارنة أسعار: {medicine.nameAr}
                <ArrowLeftRight className="w-4 h-4 text-accent-300" />
              </div>
              <div className="text-xs text-primary-100">{medicine.scientificNameAr}</div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/20 text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="text-xs text-slate-500 font-semibold">مواقع وخصومات الصيدليات المتوفر بها الدواء القريبة منك:</div>

          <div className="space-y-3">
            {pharmacyOptions.map((ph, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl border ${ph.inStock ? 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60' : 'border-red-200 dark:border-red-900/40 bg-red-50/40 dark:bg-red-950/20'} flex items-center justify-between gap-4`}
              >
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-slate-100">{ph.pharmacyName}</div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-primary-500" /> {ph.distance}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-secondary-500" /> {ph.deliveryTime}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-left">
                    <div className="text-lg font-black text-slate-900 dark:text-slate-100">{ph.price || medicine.price} ج.م</div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${ph.inStock ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {ph.inStock ? 'متوفر بالمخزون' : 'نفذت الكمية'}
                    </span>
                  </div>

                  {ph.inStock && (
                    <button
                      onClick={() => {
                        addToCart(medicine, ph.pharmacyName);
                        onClose();
                      }}
                      className="px-3.5 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-bold text-xs shadow-md shadow-primary-500/20 flex items-center gap-1 transition"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      طلب
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};

export default PriceCompareModal;
