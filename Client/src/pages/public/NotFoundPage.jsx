import React from 'react';
import { Link } from 'react-router-dom';
import { Pill, Home, Search, ArrowRight } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center space-y-8">

      {/* Animated Pill Icon */}
      <div className="relative">
        <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 dark:from-primary-900/40 dark:to-accent-900/40 flex items-center justify-center animate-float shadow-2xl shadow-primary-500/10 border border-primary-200/40 dark:border-primary-700/30">
          <Pill className="w-16 h-16 text-primary-400 dark:text-primary-500 animate-spin-slow" />
        </div>
        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-accent-500/20 flex items-center justify-center text-lg animate-bounce">
          ❓
        </div>
      </div>

      {/* Error Code */}
      <div className="space-y-3">
        <div className="text-[120px] font-black leading-none bg-gradient-to-br from-primary-500 via-accent-500 to-emerald-500 bg-clip-text text-transparent">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
          الصفحة التي تبحث عنها غير موجودة
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto text-sm leading-relaxed">
          ربما تم حذف هذه الصفحة أو تغيير عنوانها. لكن لا تقلق — الدواء الذي تبحث عنه موجود في منظومتنا!
        </p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-extrabold text-sm shadow-xl shadow-primary-500/25 transition hover:scale-105"
        >
          <Home className="w-4 h-4" /> العودة للصفحة الرئيسية
        </Link>
        <Link
          to="/search"
          className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-extrabold text-sm shadow-md hover:border-primary-400 hover:text-primary-600 transition hover:scale-105"
        >
          <Search className="w-4 h-4" /> ابحث عن دواء
        </Link>
      </div>

      {/* Quick Nav Links */}
      <div className="flex flex-wrap justify-center gap-3 text-xs">
        {[
          { label: 'الصيدليات القريبة', path: '/pharmacies' },
          { label: 'رفع روشتة', path: '/prescription' },
          { label: 'فاحص التفاعلات الدوائية', path: '/drug-checker' },
          { label: 'رادار النواقص', path: '/shortage-radar' },
          { label: 'التأمين الطبي', path: '/insurance' },
        ].map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-950/50 dark:hover:text-primary-300 transition font-medium"
          >
            {link.label}
          </Link>
        ))}
      </div>

    </div>
  );
};

export default NotFoundPage;
