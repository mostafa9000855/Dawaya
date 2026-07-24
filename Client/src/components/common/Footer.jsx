import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, ShieldCheck, HeartPulse, PhoneCall, Mail, MapPin, Award } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
                <Pill className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">دوائي | Dawaya</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-md">
              منظومة الرعاية الصحية ودواء المستقبل. نربط المرضى بأكثر من 1200 صيدلية مرخصة مع تقنيات الذكاء الاصطناعي لتوفير البدائل ومقارنة الأسعار وسرعة التوصيل.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-300 pt-2">
              <span className="inline-flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> صيدليات معتمدة 100%
              </span>
              <span className="inline-flex items-center gap-1 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                <Award className="w-4 h-4 text-amber-400" /> مرخص من وزارة الصحة
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">الخدمات الرئيسية</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/search" className="hover:text-primary-400 transition">البحث عن دواء</Link></li>
              <li><Link to="/pharmacies" className="hover:text-primary-400 transition">صيدليات 24 ساعة</Link></li>
              <li><Link to="/prescription" className="hover:text-primary-400 transition">رفع روشتة طبية</Link></li>
              <li><Link to="/reminders" className="hover:text-primary-400 transition">تنبيه الجرعات والمواعيد</Link></li>
              <li><Link to="/shortages" className="hover:text-primary-400 transition">نشرة نقص الأدوية</Link></li>
            </ul>
          </div>

          {/* Col 3: Role Portals */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">الأنظمة والبوابات</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/dashboard" className="hover:text-primary-400 transition">بوابة المرضى والمستخدمين</Link></li>
              <li><Link to="/pharmacist" className="hover:text-secondary-400 transition">بوابة الصيدلي وإدارة المخزون</Link></li>
              <li><Link to="/admin" className="hover:text-purple-400 transition">لوحة التحكم المركزية للآدمن</Link></li>
              <li><Link to="/privacy" className="hover:text-primary-400 transition">سياسة الخصوصية والأمان</Link></li>
            </ul>
          </div>

          {/* Col 4: Emergency & Support */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">الدعم والطوارئ</h4>
            <div className="space-y-3 text-sm">
              <div className="p-3 rounded-xl bg-red-950/40 border border-red-800/50 text-red-300 flex items-center gap-2">
                <HeartPulse className="w-5 h-5 text-red-400 shrink-0" />
                <div>
                  <div className="font-bold text-xs">طوارئ الصيدلية 24/7</div>
                  <div className="text-lg font-black tracking-wider font-mono">19822</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Mail className="w-4 h-4 text-primary-400" />
                <span>support@dawaya.com</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <MapPin className="w-4 h-4 text-secondary-400" />
                <span>القاهرة - الرياض - دبي</span>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>© {new Date().getFullYear()} دوائي | Dawaya Healthcare Innovation. جميع الحقوق محفوظة.</div>
          <div className="flex items-center gap-6">
            <span>شروط الاستخدام</span>
            <span>الخصوصية</span>
            <span>الأمان والتشفير SSL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
