import React, { useState } from 'react';
import { MapPin, Phone, Clock, Star, Search, ShieldCheck, MessageSquare, CheckCircle } from 'lucide-react';
import PharmacyMap from '../../components/map/PharmacyMap';

export const PharmaciesPage = () => {
  const [searchCity, setSearchCity] = useState('');
  const [onlyOpen24, setOnlyOpen24] = useState(false);
  const [selectedPharmacy, setSelectedPharmacy] = useState(null);

  const samplePharmacies = [
    {
      _id: 'ph-1',
      name: 'El-Ezaby Pharmacy - Maadi',
      nameAr: 'صيدلية العزبي - المعادي',
      phone: '+201001234567',
      addressAr: 'شارع 9، مبنى 42، المعادي، القاهرة',
      city: 'القاهرة',
      location: { lat: 29.9602, lng: 31.2569 },
      isOpen24: true,
      rating: 4.9,
      reviewCount: 142,
      image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80'
    },
    {
      _id: 'ph-2',
      name: 'Seif Pharmacy - Zamalek',
      nameAr: 'صيدلية سيف - الزمالك',
      phone: '+201009876543',
      addressAr: 'شارع 26 يوليو، الزمالك، القاهرة',
      city: 'القاهرة',
      location: { lat: 30.0617, lng: 31.2198 },
      isOpen24: true,
      rating: 4.8,
      reviewCount: 98,
      image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=600&q=80'
    },
    {
      _id: 'ph-3',
      name: 'Care & Cure Pharmacy - Heliopolis',
      nameAr: 'صيدلية الرعاية والشفاء - مصر الجديدة',
      phone: '+201005554433',
      addressAr: 'شارع الميرغني، مصر الجديدة، القاهرة',
      city: 'القاهرة',
      location: { lat: 30.0891, lng: 31.3287 },
      isOpen24: false,
      rating: 4.7,
      reviewCount: 64,
      image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const filtered = samplePharmacies.filter(p => {
    const matchCity = !searchCity || p.addressAr.includes(searchCity) || p.city.includes(searchCity);
    const match24 = !onlyOpen24 || p.isOpen24;
    return matchCity && match24;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
          <MapPin className="w-8 h-8 text-secondary-500" />
          دليل وخريطة الصيدليات المعتمدة
        </h1>
        <p className="text-xs text-slate-500">ابحث عن أقرب صيدلية متوفر لديها دوائك، تواصل معهم مباشرة أو اطلب التوصيل اللحظي</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            placeholder="ابحث بالمنطقة أو المدينة (مثلاً: المعادي، الزمالك)..."
            className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl pr-9 pl-3 py-2.5 text-xs font-medium focus:outline-none dark:text-white"
          />
        </div>

        <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={onlyOpen24}
            onChange={(e) => setOnlyOpen24(e.target.checked)}
            className="w-4 h-4 text-secondary-500 rounded focus:ring-secondary-500"
          />
          <span>عرض الصيدليات المفتوحة 24 ساعة فقط 🌙</span>
        </label>
      </div>

      {/* Main Grid: Map & List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Map */}
        <div className="lg:col-span-2">
          <PharmacyMap
            pharmacies={filtered}
            selectedPharmacy={selectedPharmacy}
            onSelectPharmacy={(ph) => setSelectedPharmacy(ph)}
          />
        </div>

        {/* Pharmacy Cards List */}
        <div className="space-y-4 max-h-[550px] overflow-y-auto pr-1">
          {filtered.map((ph) => (
            <div
              key={ph._id}
              onClick={() => setSelectedPharmacy(ph)}
              className={`p-4 rounded-3xl border transition-all cursor-pointer ${
                selectedPharmacy?._id === ph._id
                  ? 'border-secondary-500 bg-secondary-50/50 dark:bg-secondary-950/40 ring-2 ring-secondary-500/20'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300 shadow-md'
              }`}
            >
              <div className="flex gap-3 items-start">
                <img src={ph.image} alt={ph.nameAr} className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{ph.nameAr}</h3>
                    <span className="text-xs font-bold text-amber-500 flex items-center gap-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {ph.rating}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-secondary-500 shrink-0" /> {ph.addressAr}
                  </div>
                  <div className="text-xs text-slate-500 flex items-center gap-1 mt-1 font-mono">
                    <Phone className="w-3 h-3 text-primary-500 shrink-0" /> {ph.phone}
                  </div>
                </div>
              </div>

              <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs">
                <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${ph.isOpen24 ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                  {ph.isOpen24 ? 'خدمة 24 ساعة' : 'مفتوح الآن'}
                </span>
                <span className="text-secondary-600 dark:text-secondary-400 font-bold flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-secondary-500" /> التوصيل متاح
                </span>
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${ph.location.lat},${ph.location.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold text-[11px] shadow-md shadow-blue-500/20 transition"
              >
                🧭 الاتجاهات عبر Google Maps
              </a>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default PharmaciesPage;
