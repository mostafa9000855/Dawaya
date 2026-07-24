import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { User, Mail, Phone, Save, Shield, AlertTriangle, HeartPulse, Droplets, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export const ProfilePage = () => {
  const { user, switchRole } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '+201001234567');
  const [bloodType, setBloodType] = useState('O+');
  const [allergies, setAllergies] = useState('لا توجد حساسيات معروفة');
  const [conditions, setConditions] = useState('ضغط دم خفيف، غير متابع');

  const handleSave = () => {
    setEditing(false);
    toast.success('تم حفظ الملف الصحي بنجاح ✅');
  };

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary-600 via-primary-500 to-accent-600 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative">
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'}
              alt={user?.name}
              className="w-24 h-24 rounded-3xl object-cover border-4 border-white/40 shadow-xl"
            />
            <span className="absolute -bottom-2 -right-2 bg-emerald-400 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow">
              {user?.role === 'admin' ? 'Admin' : user?.role === 'pharmacist' ? 'صيدلي' : 'مريض'}
            </span>
          </div>
          <div className="text-center sm:text-right">
            <h1 className="text-2xl font-black">{user?.name || 'أحمد محمود'}</h1>
            <p className="text-sm text-primary-100">{user?.email}</p>
            <p className="text-xs text-primary-200 mt-1">{user?.phone || '+201001234567'}</p>
          </div>
          <div className="sm:mr-auto">
            <button
              onClick={() => setEditing(!editing)}
              className="px-5 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white font-bold text-sm transition"
            >
              {editing ? '❌ إلغاء التعديل' : '✏️ تعديل الملف الشخصي'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Personal Info Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-5">
          <h2 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <User className="w-5 h-5 text-primary-500" /> البيانات الشخصية
          </h2>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500">الاسم الكامل</label>
              {editing ? (
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              ) : (
                <div className="font-bold text-slate-900 dark:text-white text-sm">{name || user?.name}</div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> البريد الإلكتروني</label>
              <div className="font-bold text-slate-900 dark:text-white text-sm">{user?.email}</div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> رقم الهاتف</label>
              {editing ? (
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              ) : (
                <div className="font-bold text-slate-900 dark:text-white text-sm font-mono">{phone}</div>
              )}
            </div>
          </div>

          {editing && (
            <button
              onClick={handleSave}
              className="w-full py-3 rounded-2xl bg-primary-500 hover:bg-primary-600 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" /> حفظ التعديلات
            </button>
          )}
        </div>

        {/* Medical Profile Card */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-5">
          <h2 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <HeartPulse className="w-5 h-5 text-red-500" /> السجل الصحي الطبي
          </h2>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 flex items-center gap-1"><Droplets className="w-3.5 h-3.5 text-red-500" /> فصيلة الدم</label>
              {editing ? (
                <div className="flex flex-wrap gap-2">
                  {bloodTypes.map((bt) => (
                    <button
                      key={bt}
                      onClick={() => setBloodType(bt)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${bloodType === bt ? 'bg-red-500 text-white border-red-500' : 'border-slate-200 dark:border-slate-700 text-slate-600'}`}
                    >
                      {bt}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="inline-flex items-center gap-2">
                  <span className="text-2xl font-black text-red-600 dark:text-red-400">{bloodType}</span>
                  <span className="text-xs text-slate-500">فصيلة الدم المسجلة</span>
                </div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> الحساسيات الدوائية</label>
              {editing ? (
                <textarea
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                />
              ) : (
                <div className="text-sm text-slate-700 dark:text-slate-300 p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-900/50">{allergies}</div>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-blue-500" /> الأمراض المزمنة</label>
              {editing ? (
                <textarea
                  value={conditions}
                  onChange={(e) => setConditions(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                />
              ) : (
                <div className="text-sm text-slate-700 dark:text-slate-300 p-3 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-900/50">{conditions}</div>
              )}
            </div>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl">
          <h2 className="font-extrabold text-lg text-slate-900 dark:text-white flex items-center gap-2 mb-5">
            <Clock className="w-5 h-5 text-accent-500" /> ملخص النشاط والإحصائيات
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'إجمالي الطلبات', value: '12', icon: '📦', color: 'text-primary-600' },
              { label: 'الروشتات المرفوعة', value: '4', icon: '📸', color: 'text-accent-600' },
              { label: 'أدوية مفضلة', value: '8', icon: '❤️', color: 'text-red-500' },
              { label: 'تنبيهات الجرعات النشطة', value: '3', icon: '⏰', color: 'text-purple-600' },
            ].map((stat, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className={`text-2xl font-black ${stat.color}`}>{stat.value}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
