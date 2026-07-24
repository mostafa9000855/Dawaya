import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, ArrowLeftRight, FileText, CheckCircle2 } from 'lucide-react';
import MedicineCard from '../../components/medicine/MedicineCard';
import PriceCompareModal from '../../components/medicine/PriceCompareModal';
import { mockMedicines } from '../../services/medicineService';
import { useTheme } from '../../context/ThemeContext';

export const SearchPage = () => {
  const { lang } = useTheme();
  const isAr = lang === 'ar';

  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [prescriptionOnly, setPrescriptionOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular');
  const [compareMedicine, setCompareMedicine] = useState(null);

  const categories = [
    { id: 'all', nameAr: 'الكل', nameEn: 'All' },
    { id: 'Pain relief', nameAr: 'مسكنات الألم', nameEn: 'Pain Relief' },
    { id: 'Antibiotics', nameAr: 'المضادات الحيوية', nameEn: 'Antibiotics' },
    { id: 'Diabetes', nameAr: 'أدوية السكري', nameEn: 'Diabetes' },
    { id: 'Cold & Flu', nameAr: 'البرد والإنفلونزا', nameEn: 'Cold & Flu' },
    { id: 'Cardiovascular', nameAr: 'أمراض القلب', nameEn: 'Cardiovascular' }
  ];

  let filtered = mockMedicines.filter(m => {
    const matchQuery = !query.trim() ||
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.nameAr.includes(query) ||
      m.scientificName.toLowerCase().includes(query.toLowerCase()) ||
      m.scientificNameAr.includes(query);

    const matchCat = selectedCategory === 'all' || m.category === selectedCategory;
    const matchRx = !prescriptionOnly || m.requiresPrescription;

    return matchQuery && matchCat && matchRx;
  });

  if (sortBy === 'priceLow') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'priceHigh') {
    filtered.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Search & Filter Bar */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
        
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 text-primary-500 absolute right-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? "ابحث باسم الدواء، المادة الفعالة، أو الشكوى المرضية..." : "Search medicine name, active ingredient, or symptom..."}
              className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl pr-12 pl-4 py-3.5 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3.5 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none"
            >
              <option value="popular">{isAr ? "الأكثر شيوعاً" : "Most Popular"}</option>
              <option value="priceLow">{isAr ? "السعر: من الأقل للأعلى" : "Price: Low to High"}</option>
              <option value="priceHigh">{isAr ? "السعر: من الأعلى للأقل" : "Price: High to Low"}</option>
            </select>
          </div>
        </div>

        {/* Categories Chips & Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {isAr ? cat.nameAr : cat.nameEn}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={prescriptionOnly}
              onChange={(e) => setPrescriptionOnly(e.target.checked)}
              className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
            />
            <span>{isAr ? "الأدوية التي تتطلب روشتة فقط" : "Prescription Only (Rx)"}</span>
          </label>
        </div>

      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
          {isAr ? `نتائج البحث (${filtered.length} دواء)` : `Search Results (${filtered.length} items)`}
        </h2>
      </div>

      {/* Medicines Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((medicine) => (
            <MedicineCard
              key={medicine._id}
              medicine={medicine}
              onComparePrices={(med) => setCompareMedicine(med)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 text-center space-y-4 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="text-4xl">🔍</div>
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
            {isAr ? "لم نجد نتائج مطابقة لمفردات البحث" : "No matching medicine found"}
          </h3>
          <p className="text-xs text-slate-500">
            {isAr ? "تأكد من كتابة الاسم بطريقة صحيحة أو ابحث عن المادة الفعالة" : "Try searching by active ingredient or checking spelling"}
          </p>
        </div>
      )}

      {/* Price Comparison Modal */}
      {compareMedicine && (
        <PriceCompareModal
          medicine={compareMedicine}
          onClose={() => setCompareMedicine(null)}
        />
      )}

    </div>
  );
};

export default SearchPage;
