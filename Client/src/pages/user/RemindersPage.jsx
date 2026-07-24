import React, { useState } from 'react';
import { Clock, Plus, Bell, CheckCircle2, Pill, AlertCircle, Sun, Moon, Sunrise } from 'lucide-react';
import toast from 'react-hot-toast';

export const RemindersPage = () => {
  const [reminders, setReminders] = useState([
    {
      id: 1,
      medicineName: 'بانادول إكسترا 500 ملجم',
      dosage: 'قرص واحد',
      time: '08:00 صباحاً',
      period: 'morning',
      taken: true
    },
    {
      id: 2,
      medicineName: 'أوجمنتين 1 جرام',
      dosage: 'قرص واحد (بعد الأكل)',
      time: '02:00 ظهراً',
      period: 'afternoon',
      taken: false
    },
    {
      id: 3,
      medicineName: 'جلوكوفاج إكس آر 1000 ملجم',
      dosage: 'قرص واحد مع العشاء',
      time: '09:00 مساءً',
      period: 'evening',
      taken: false
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newMedName, setNewMedName] = useState('');
  const [newTime, setNewTime] = useState('08:00');

  const toggleTaken = (id) => {
    setReminders(prev => prev.map(r => {
      if (r.id === id) {
        const updatedStatus = !r.taken;
        toast.success(updatedStatus ? `تم تأكيد أخذ جرعة ${r.medicineName} 💊` : 'تم إلغاء تأكيد الجرعة');
        return { ...r, taken: updatedStatus };
      }
      return r;
    }));
  };

  const handleAddReminder = (e) => {
    e.preventDefault();
    if (!newMedName.trim()) return;

    setReminders(prev => [
      ...prev,
      {
        id: Date.now(),
        medicineName: newMedName,
        dosage: 'قرص واحد',
        time: `${newTime}`,
        period: 'morning',
        taken: false
      }
    ]);
    setNewMedName('');
    setShowAddModal(false);
    toast.success('تم إضافة منبه جديد لمواعيد الدواء ✨');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <Clock className="w-8 h-8 text-purple-500" />
            منبه الجرعات ومواعيد الدواء
          </h1>
          <p className="text-xs text-slate-500">نظام ذكي يذكرك بمواعيد الأدوية لضمان الامتثال العلاجي التام</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-5 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-lg shadow-purple-500/25 flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" />
          إضافة منبه دواء جديد
        </button>
      </div>

      {/* Daily Progress Widget */}
      <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-primary-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full">نسبة الالتزام اليومي</span>
          <h2 className="text-3xl font-black">تم أخذ 1 من أصل 3 جرعات اليوم</h2>
          <p className="text-xs text-purple-100">الجرعة القادمة: أوجمنتين 1 جرام في تمام الساعة 02:00 ظهراً</p>
        </div>
        <div className="w-24 h-24 rounded-full border-8 border-white/30 flex items-center justify-center font-black text-2xl">
          33%
        </div>
      </div>

      {/* Reminders List */}
      <div className="space-y-4">
        <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">جدول جرعات اليوم (الجمعة 24 يوليو)</h3>

        <div className="space-y-3">
          {reminders.map((r) => (
            <div
              key={r.id}
              className={`p-5 rounded-3xl border transition-all ${
                r.taken
                  ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50 opacity-80'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-md'
              } flex items-center justify-between gap-4`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 ${
                  r.taken ? 'bg-emerald-100 text-emerald-600' : 'bg-purple-100 text-purple-600 dark:bg-purple-950'
                }`}>
                  <Pill className="w-6 h-6" />
                </div>
                <div>
                  <h4 className={`font-extrabold text-base ${r.taken ? 'line-through text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                    {r.medicineName}
                  </h4>
                  <div className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                    <span>{r.dosage}</span>
                    <span>•</span>
                    <span className="font-bold text-purple-600 dark:text-purple-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {r.time}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => toggleTaken(r.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 ${
                  r.taken
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-emerald-500 hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {r.taken ? 'تم أخذ الجرعة ✅' : 'تأكيد أخذ الجرعة'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Add Reminder Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-6">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">إضافة منبه دواء جديد</h3>
            <form onSubmit={handleAddReminder} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">اسم الدواء</label>
                <input
                  type="text"
                  required
                  value={newMedName}
                  onChange={(e) => setNewMedName(e.target.value)}
                  placeholder="مثلاً: كليكسان 40 ملجم..."
                  className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">وقت الجرعة</label>
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-xs font-medium focus:outline-none dark:text-white"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 py-3 rounded-xl bg-purple-600 text-white font-bold text-xs shadow-md">
                  حفظ المنبه
                </button>
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold text-xs">
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default RemindersPage;
