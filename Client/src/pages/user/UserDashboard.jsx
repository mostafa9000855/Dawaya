import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Package, Clock, FileText, Heart, User, ShieldCheck, CheckCircle2, ChevronLeft, MapPin } from 'lucide-react';
import { mockMedicines } from '../../services/medicineService';

export const UserDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('orders');

  const orders = [
    {
      id: 'DWY-98214',
      pharmacy: 'صيدلية العزبي - المعادي',
      items: ['بانادول إكسترا 500 ملجم (عدد 2)', 'أوجمنتين 1 جرام (عدد 1)'],
      total: 200,
      status: 'out_for_delivery',
      statusText: 'في الطريق إليك 🛵',
      date: 'اليوم، 06:30 م'
    },
    {
      id: 'DWY-77301',
      pharmacy: 'صيدلية سيف - الزمالك',
      items: ['كاتافلام 50 ملجم (عدد 1)'],
      total: 60,
      status: 'completed',
      statusText: 'تم التسليم بنجاح ✅',
      date: 'أمس، 02:15 م'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Profile Header Banner */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'}
            alt={user?.name}
            className="w-20 h-20 rounded-2xl object-cover border-4 border-white/30 shadow-lg"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">{user?.name || 'أحمد محمود'}</h1>
              <span className="bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-bold">مريض معتمد</span>
            </div>
            <p className="text-xs text-primary-100 mt-1">{user?.email} • {user?.phone}</p>
            <div className="flex items-center gap-2 text-xs text-emerald-200 mt-2 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>فصيلة الدم: O+ | لا توجد حساسيات مسجلة</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-center bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20">
            <div className="text-xl font-black">2</div>
            <div className="text-[10px] text-primary-100">طلبات نشطة</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20">
            <div className="text-xl font-black">4</div>
            <div className="text-[10px] text-primary-100">أدوية مفضلة</div>
          </div>
        </div>
      </div>

      {/* Tabs Bar */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'orders' ? 'bg-primary-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          <Package className="w-4 h-4" /> طلباتي وحجوزاتي
        </button>
        <button
          onClick={() => setActiveTab('favorites')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'favorites' ? 'bg-primary-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          <Heart className="w-4 h-4" /> المفضلة
        </button>
        <button
          onClick={() => setActiveTab('prescriptions')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'prescriptions' ? 'bg-primary-500 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          <FileText className="w-4 h-4" /> روشتاتي المرفوعة
        </button>
      </div>

      {/* Orders Tab Content */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.map((ord) => (
            <div key={ord.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-700">
                <div>
                  <span className="font-mono text-xs text-slate-400 font-bold">{ord.id}</span>
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">{ord.pharmacy}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-50 text-primary-600 dark:bg-primary-950 dark:text-primary-300 border border-primary-200">
                    {ord.statusText}
                  </span>
                  <span className="text-xs text-slate-400">{ord.date}</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <div className="font-bold">محتويات الشحنة:</div>
                <ul className="list-disc list-inside space-y-0.5 font-medium text-slate-500 dark:text-slate-400">
                  {ord.items.map((it, idx) => <li key={idx}>{it}</li>)}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">الإجمالي: <strong className="text-slate-900 dark:text-white text-base">{ord.total} ج.م</strong></span>
                <button className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-xs font-bold hover:bg-primary-50 hover:text-primary-600 transition">
                  تتبع مباشر على الخريطة 🛵
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Favorites Tab Content */}
      {activeTab === 'favorites' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockMedicines.slice(0, 3).map((med) => (
            <div key={med._id} className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 flex items-center gap-4">
              <img src={med.image} alt={med.nameAr} className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{med.nameAr}</h4>
                <span className="text-xs text-slate-400 font-mono">{med.dosage}</span>
                <div className="text-sm font-black text-slate-900 dark:text-white mt-1">{med.price} ج.م</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Prescriptions Tab Content */}
      {activeTab === 'prescriptions' && (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-accent-500" />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">روشتة د. أحمد حسن (24 يوليو 2026)</h4>
              <p className="text-xs text-slate-500">تم التحليل بواسطة الذكاء الاصطناعي - أوجمنتين + بانادول</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default UserDashboard;
