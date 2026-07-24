import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Pill, ShieldCheck, HeartPulse, Mail, MapPin, Award,
  ArrowRight, MessageSquare, Phone, Star, Zap
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useTheme } from '../../context/ThemeContext';

export const Footer = () => {
  const { lang } = useTheme();
  const [email, setEmail] = useState('');

  const isAr = lang === 'ar';

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success(isAr ? 'تم اشتراكك في النشرة الطبية الأسبوعية! ✅' : 'Subscribed to weekly health newsletter! ✅');
    setEmail('');
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/60">

          {/* Brand */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-600 via-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Pill className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-xl font-black text-white">دوائي | Dawaya</div>
                <div className="text-[10px] text-slate-500">{isAr ? 'منظومة الدواء الذكية' : 'Smart Medicine Ecosystem'}</div>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {isAr ? (
                <>نربط المرضى بأكثر من <span className="text-white font-bold">1,240 صيدلية</span> مرخصة عبر تقنيات الذكاء الاصطناعي. نوفر البدائل، نقارن الأسعار، ونوصّل الدواء خلال دقائق.</>
              ) : (
                <>Connecting patients with over <span className="text-white font-bold">1,240 verified pharmacies</span> via AI. Compare prices, find substitutes, and get medicine delivered in minutes.</>
              )}
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />, label: isAr ? 'معتمد 100%' : '100% Verified' },
                { icon: <Award className="w-3.5 h-3.5 text-amber-400" />, label: isAr ? 'وزارة الصحة' : 'Ministry Approved' },
                { icon: <Star className="w-3.5 h-3.5 text-yellow-400" />, label: '4.9/5 Rating' },
                { icon: <Zap className="w-3.5 h-3.5 text-blue-400" />, label: isAr ? 'توصيل خلال 30 دقيقة' : '30-min Express Delivery' },
              ].map((b, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 bg-slate-800/80 border border-slate-700/60 px-2.5 py-1 rounded-full text-[10px] font-bold text-slate-300">
                  {b.icon}{b.label}
                </span>
              ))}
            </div>

            {/* Newsletter Signup */}
            <form onSubmit={handleNewsletter} className="space-y-2 pt-1">
              <p className="text-xs font-bold text-slate-300">
                {isAr ? '📧 اشترك في النشرة الطبية الأسبوعية' : '📧 Subscribe to Weekly Medical Newsletter'}
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isAr ? 'بريدك الإلكتروني...' : 'Your email address...'}
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-primary-500 transition"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-xl transition"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Col 2: Core Services */}
          <div>
            <h4 className="text-white font-extrabold text-sm mb-4 flex items-center gap-2">
              💊 {isAr ? 'خدمات دوائي' : 'Dawaya Services'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                [isAr ? 'ابحث عن دواء' : 'Search Medicine', '/search'],
                [isAr ? 'صيدليات 24 ساعة' : '24/7 Pharmacies', '/pharmacies'],
                [isAr ? 'رفع روشتة بالذكاء الاصطناعي' : 'AI Prescription Upload', '/prescription'],
                [isAr ? 'منبه الجرعات والمواعيد' : 'Pill Reminders', '/reminders'],
                [isAr ? 'تتبع الطلب اللحظي' : 'Live Order Tracking', '/order-tracking'],
                [isAr ? 'فاحص التفاعلات الدوائية' : 'Drug Interaction Checker', '/drug-checker'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-primary-400 transition flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition -mr-1" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Innovations */}
          <div>
            <h4 className="text-white font-extrabold text-sm mb-4 flex items-center gap-2">
              🚀 {isAr ? 'التقنيات والأنظمة' : 'Tech & Systems'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                [isAr ? 'رادار نقص الأدوية' : 'Shortage Radar', '/shortage-radar'],
                [isAr ? 'حاسبة التأمين الطبي' : 'Insurance Copay Calc', '/insurance'],
                [isAr ? 'لوحة تحكم المرضى' : 'Patient Dashboard', '/dashboard'],
                [isAr ? 'بوابة الصيدلي' : 'Pharmacist Portal', '/pharmacist'],
                [isAr ? 'لوحة الإدارة المركزية' : 'Admin Portal', '/admin'],
                [isAr ? 'ملفي الشخصي الطبي' : 'Medical Profile', '/profile'],
              ].map(([label, path]) => (
                <li key={path}>
                  <Link to={path} className="hover:text-accent-400 transition flex items-center gap-1.5 group">
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition -mr-1" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Support & Emergency */}
          <div>
            <h4 className="text-white font-extrabold text-sm mb-4">📞 {isAr ? 'الدعم والطوارئ' : 'Support & Hotline'}</h4>
            <div className="space-y-3">
              {/* Emergency */}
              <div className="p-3 rounded-2xl bg-red-950/40 border border-red-800/50 text-red-300">
                <div className="flex items-center gap-2 mb-1">
                  <HeartPulse className="w-4 h-4 text-red-400 animate-pulse" />
                  <span className="text-[10px] font-bold text-red-400">{isAr ? 'خط طوارئ الصيادلة 24/7' : '24/7 Pharmacy Hotline'}</span>
                </div>
                <div className="text-xl font-black tracking-wider font-mono text-white">19822</div>
              </div>

              <div className="space-y-2 text-xs">
                <a href="mailto:support@dawaya.com" className="flex items-center gap-2 hover:text-primary-400 transition">
                  <Mail className="w-4 h-4 text-primary-400" />
                  support@dawaya.com
                </a>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-secondary-400" />
                  <span className="font-mono">+20 100 123 4567</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-accent-400" />
                  <span>{isAr ? 'القاهرة · الرياض · دبي · عمّان' : 'Cairo · Riyadh · Dubai · Amman'}</span>
                </div>
              </div>

              {/* Social */}
              <div className="flex gap-2 pt-1">
                {['📘 Facebook', '🐦 X', '📸 Instagram'].map((s) => (
                  <span key={s} className="text-[10px] px-2 py-1 rounded-lg bg-slate-800 text-slate-400 cursor-pointer hover:text-white hover:bg-slate-700 transition">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Pill className="w-3.5 h-3.5 text-primary-500" />
            <span>© {new Date().getFullYear()} دوائي | Dawaya — All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="hover:text-slate-300 cursor-pointer transition">{isAr ? 'شروط الاستخدام' : 'Terms of Use'}</span>
            <span className="hover:text-slate-300 cursor-pointer transition">{isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}</span>
            <span className="hover:text-slate-300 cursor-pointer transition">{isAr ? 'تشفير SSL 256-bit' : 'SSL Encryption'}</span>
            <span className="text-slate-700">|</span>
            <span className="text-emerald-600 font-bold">v2.0.0</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
