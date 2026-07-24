import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Shield, Users, Store, Pill, DollarSign, Activity, CheckCircle, XCircle, AlertTriangle, Plus, Search, Edit } from 'lucide-react';
import toast from 'react-hot-toast';
import { mockMedicines } from '../../services/medicineService';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const stats = {
    usersCount: 52400,
    pharmaciesCount: 1240,
    medicinesCount: 15800,
    totalOrders: 184500,
    totalRevenue: '4,280,000 ج.م'
  };

  const usersList = [
    { id: 'u1', name: 'أحمد محمود', email: 'user@dawaya.com', role: 'user', status: 'نشط' },
    { id: 'u2', name: 'د. عمر خالد', email: 'pharmacist@dawaya.com', role: 'pharmacist', status: 'نشط' },
    { id: 'u3', name: 'د. سارة السيد', email: 'admin@dawaya.com', role: 'admin', status: 'نشط' }
  ];

  const pendingPharmacies = [
    { id: 'p1', name: 'صيدلية النور - مدينة نصر', license: 'PH-EG-99120', phone: '+201004443322', status: 'بانتظار المراجعة' }
  ];

  const handleApprovePharmacy = (id) => {
    toast.success('تم قبول وتفعيل ترخيص الصيدلية بنجاح ✨');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Admin Header Banner */}
      <div className="bg-gradient-to-r from-purple-800 via-purple-700 to-indigo-800 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-3xl">
            👑
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">{user?.name || 'د. سارة السيد (مديرة المنظومة)'}</h1>
              <span className="bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-bold">Super Admin</span>
            </div>
            <p className="text-xs text-purple-200 mt-1">المركز الرئيسي للتحكم وإدارة الرعاية الصحية بالجمهورية</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> النظام يعمل بكفاءة 99.9%
          </span>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold">المستخدمون النشطون</span>
            <Users className="w-5 h-5 text-primary-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{stats.usersCount.toLocaleString()}</div>
          <div className="text-[10px] text-emerald-600 font-bold">↑ +12% هذا الشهر</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold">الصيدليات المعتمدة</span>
            <Store className="w-5 h-5 text-secondary-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{stats.pharmaciesCount.toLocaleString()}</div>
          <div className="text-[10px] text-emerald-600 font-bold">1,240 صيدلية 24h</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold">إجمالي الأدوية المسجلة</span>
            <Pill className="w-5 h-5 text-accent-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{stats.medicinesCount.toLocaleString()}</div>
          <div className="text-[10px] text-slate-400 font-medium">محدث بحسب الهيئة</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-5 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold">إجمالي مبيعات المنظومة</span>
            <DollarSign className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white">{stats.totalRevenue}</div>
          <div className="text-[10px] text-emerald-600 font-bold">عمولات المنصة 5%</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'overview' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          نظرة عامة والتقارير
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'users' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          إدارة المستخدمين والأدوار
        </button>
        <button
          onClick={() => setActiveTab('pharmacies')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
            activeTab === 'pharmacies' ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          اعتماد ترخيص الصيدليات (1)
        </button>
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">أهم الأدوية المعروضة برادار النقص</h3>
            <div className="space-y-3">
              {mockMedicines.slice(0, 3).map((m) => (
                <div key={m._id} className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">{m.nameAr}</span>
                  <span className="text-xs font-bold text-red-500">خطر النقص: {m.shortageRiskScore}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">سجل أنشطة النظام والحماية SSL</h3>
            <div className="text-xs text-slate-500 space-y-2 font-mono">
              <div>[18:50:12] JWT Auth: Login success for user@dawaya.com</div>
              <div>[18:45:00] OCR Engine: Prescription analyzed (Confidence 94%)</div>
              <div>[18:30:22] MongoDB: Stocks updated for pharmacy ph-1</div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Users */}
      {activeTab === 'users' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">قائمة مستخدمي المنظومة والأدوار</h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {usersList.map((u) => (
              <div key={u.id} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">{u.name}</div>
                  <div className="text-slate-400 font-mono">{u.email}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-bold">{u.role}</span>
                  <span className="text-emerald-600 font-bold">{u.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Pharmacies Approval */}
      {activeTab === 'pharmacies' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white">طلب ترخيص صيدلية جديد بانتظار الاعتماد</h3>
          {pendingPharmacies.map((ph) => (
            <div key={ph.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{ph.name}</h4>
                <p className="text-xs text-slate-500 font-mono">رخصة رقم: {ph.license} • هاتف: {ph.phone}</p>
              </div>
              <button
                onClick={() => handleApprovePharmacy(ph.id)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
              >
                اعتماد وتفعيل الصيدلية ✨
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
