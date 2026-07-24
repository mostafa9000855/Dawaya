import React, { useState } from 'react';
import { ShoppingBag, CheckCircle, ShieldAlert, FileText, ArrowLeftRight, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';

export const MedicineCard = ({ medicine, onComparePrices, onViewDetails }) => {
  const { addToCart } = useCart();
  const { lang } = useTheme();
  const [isFavorite, setIsFavorite] = useState(false);

  const isAr = lang === 'ar';

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-700/80 shadow-md hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
      
      {/* Top Badges & Favorite Button */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 border border-primary-100 dark:border-primary-900">
            {isAr ? (medicine.categoryAr || medicine.category) : medicine.category}
          </span>
          {medicine.requiresPrescription && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900 flex items-center gap-1">
              <FileText className="w-3 h-3" /> {isAr ? 'يتطلب روشتة' : 'Rx Required'}
            </span>
          )}
        </div>

        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className={`p-2 rounded-full transition ${isFavorite ? 'bg-red-50 text-red-500' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 hover:text-red-500'}`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500' : ''}`} />
        </button>
      </div>

      {/* Image & Title */}
      <div className="flex gap-4 items-start mb-4 cursor-pointer" onClick={() => onViewDetails && onViewDetails(medicine)}>
        <img
          src={medicine.image}
          alt={medicine.name}
          className="w-20 h-20 rounded-2xl object-cover border border-slate-100 dark:border-slate-700 group-hover:scale-105 transition-transform duration-300 shrink-0"
        />
        <div>
          <h4 className="font-extrabold text-base text-slate-900 dark:text-slate-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition">
            {isAr ? medicine.nameAr : medicine.name}
          </h4>
          <span className="text-xs text-slate-400 font-sans block">{isAr ? medicine.name : medicine.nameAr}</span>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
            {isAr ? (medicine.scientificNameAr || medicine.scientificName) : medicine.scientificName}
          </p>
          <div className="text-[11px] text-slate-400 mt-1 font-mono">{medicine.dosage} - {isAr ? (medicine.formAr || medicine.form) : medicine.form}</div>
        </div>
      </div>

      {/* Stock Status Banner */}
      <div className="mb-4">
        {medicine.shortageRisk === 'high' ? (
          <div className="text-[11px] p-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900 flex items-center justify-between">
            <span className="flex items-center gap-1 font-semibold">
              <ShieldAlert className="w-3.5 h-3.5 text-red-500" /> {isAr ? 'تنبيه نقص بالأسواق' : 'Shortage Warning'}
            </span>
            <button
              onClick={() => onComparePrices && onComparePrices(medicine)}
              className="text-[10px] underline font-bold"
            >
              {isAr ? 'بحث عن البدائل' : 'Find Substitutes'}
            </button>
          </div>
        ) : (
          <div className="text-[11px] p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 flex items-center gap-1 font-semibold">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-500" /> {isAr ? 'متوفر بـ 3 صيدليات قريبة' : 'Available in 3 nearby pharmacies'}
          </div>
        )}
      </div>

      {/* Price & Actions */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2">
        <div>
          <span className="text-xs text-slate-400 block">{isAr ? 'السعر المعتمد' : 'Retail Price'}</span>
          <span className="text-xl font-black text-slate-900 dark:text-slate-100">{medicine.price} <span className="text-xs font-normal text-slate-500">{isAr ? 'ج.م' : 'EGP'}</span></span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onComparePrices && onComparePrices(medicine)}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-primary-50 text-slate-600 dark:text-slate-300 hover:text-primary-600 transition"
            title={isAr ? 'مقارنة أسعار الصيدليات' : 'Compare Pharmacy Prices'}
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => addToCart(medicine)}
            className="px-4 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-bold text-xs shadow-md shadow-primary-500/25 flex items-center gap-1.5 transition"
          >
            <ShoppingBag className="w-4 h-4" />
            {isAr ? 'إضافة للسلة' : 'Add to Cart'}
          </button>
        </div>
      </div>

    </div>
  );
};

export default MedicineCard;
