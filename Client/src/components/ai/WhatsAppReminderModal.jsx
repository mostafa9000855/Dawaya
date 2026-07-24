import React, { useState } from 'react';
import { MessageSquare, Send, CheckCircle2, X, Sparkles, Clock, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

export const WhatsAppReminderModal = ({ isOpen, onClose }) => {
  const [phone, setPhone] = useState('+201001234567');
  const [drugName, setDrugName] = useState('Panadol Extra (بانادول إكسترا)');
  const [dosageTime, setDosageTime] = useState('09:00 AM');
  const [frequency, setFrequency] = useState('EVERY_8_HOURS');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setSubscribing(true);

    setTimeout(() => {
      setSubscribing(false);
      setSubscribed(true);
      toast.success('تم تفعيل تنبيهات الواتساب التلقائية بنجاح! 📲');
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-700 space-y-6">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
            <MessageSquare className="w-3.5 h-3.5" /> التنبيهات المباشرة عبر الواتساب
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">تنبيهات الجرعات على الواتساب 📲</h2>
          <p className="text-xs text-slate-500">احصل على رسالة واتساب تلقائية في موعد دواءك لتذكيرك بمواعيد الجرعات</p>
        </div>

        {subscribed ? (
          <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 text-center space-y-3 animate-fade-in">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-slate-900 dark:text-white text-base">تم التفعيل بنجاح!</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              ستصلك رسائل تذكير تلقائية على رقم الواتساب <span className="font-bold font-mono">{phone}</span> بمواعيد الجرعات لدواء <span className="font-bold">{drugName}</span>.
            </p>
            <button
              onClick={() => { setSubscribed(false); onClose(); }}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
            >
              تم، إغلاق النافذة
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-500" /> رقم الواتساب
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm font-mono dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">اسم الدواء</label>
              <input
                type="text"
                required
                value={drugName}
                onChange={(e) => setDrugName(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-500" /> موعد الجرعة الأولى
                </label>
                <input
                  type="text"
                  value={dosageTime}
                  onChange={(e) => setDosageTime(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-2.5 text-xs font-mono dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">التكرار اليومي</label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-3 py-2.5 text-xs font-bold dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="EVERY_8_HOURS">كل 8 ساعات (3 مرات)</option>
                  <option value="EVERY_12_HOURS">كل 12 ساعة (مرتين)</option>
                  <option value="ONCE_DAILY">مرة واحدة يومياً</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={subscribing}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-600 to-accent-600 hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {subscribing ? (
                <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div> جاري الربط بالواتساب...</>
              ) : (
                <><Send className="w-4 h-4" /> تفعيل التنبيهات المباشرة مجاناً</>
              )}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

export default WhatsAppReminderModal;
