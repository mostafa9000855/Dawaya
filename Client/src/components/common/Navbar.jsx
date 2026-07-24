import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useCart } from '../../context/CartContext';
import {
  Pill,
  Search,
  MapPin,
  FileText,
  Clock,
  ShoppingCart,
  User,
  Shield,
  Stethoscope,
  Sun,
  Moon,
  Globe,
  Menu,
  X,
  Bot,
  AlertTriangle,
  Mic,
  Eye,
  Truck,
  CreditCard,
  Activity
} from 'lucide-react';

export const Navbar = ({ onOpenAiAssistant, onOpenVoice, onOpenPillId }) => {
  const { t } = useTranslation();
  const { user, switchRole, logout } = useAuth();
  const { darkMode, toggleTheme, dir, lang, toggleLanguage } = useTheme();
  const { cartItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/60 dark:border-slate-800 transition-all duration-300">
      {/* Top Banner - Role Switcher & System Status */}
      <div className="bg-slate-900 dark:bg-slate-950 text-slate-300 text-xs py-1.5 px-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            {t('nav.pharmaciesConnected', 'شبكة الصيدليات: متصلة (1,240 صيدلية)')}
          </span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <button 
            onClick={onOpenAiAssistant}
            className="hidden sm:flex items-center gap-1 text-accent-500 hover:text-accent-400 transition"
          >
            <Bot className="w-3.5 h-3.5" />
            {t('nav.aiAssistant', 'المساعد الطبي الذكي')}
          </button>
          <span className="hidden md:inline text-slate-500">|</span>
          <Link to="/order-tracking" className="hidden md:flex items-center gap-1 text-emerald-400 hover:underline">
            <Truck className="w-3.5 h-3.5" /> {t('nav.liveTracking', 'تتبع الطلب اللحظي')}
          </Link>
        </div>

        {/* Role Selector Buttons for Demo presentation */}
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 text-[11px] hidden md:inline">{t('nav.demoMode', 'وضع العرض:')}</span>
          <button
            onClick={() => switchRole('user')}
            className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${user?.role === 'user' ? 'bg-primary-500 text-white font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
          >
            {t('nav.patient', 'مريض')}
          </button>
          <button
            onClick={() => switchRole('pharmacist')}
            className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${user?.role === 'pharmacist' ? 'bg-secondary-500 text-white font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
          >
            {t('nav.pharmacist', 'صيدلي')}
          </button>
          <button
            onClick={() => switchRole('admin')}
            className={`px-2 py-0.5 rounded text-[11px] font-medium transition ${user?.role === 'admin' ? 'bg-purple-600 text-white font-bold' : 'bg-slate-800 text-slate-400 hover:text-white'}`}
          >
            {t('nav.admin', 'آدمن')}
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary-600 via-primary-500 to-accent-500 p-0.5 shadow-lg shadow-primary-500/25 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
            <div className="w-full h-full bg-white dark:bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Pill className="w-6 h-6 text-primary-500 group-hover:rotate-45 transition-transform duration-500" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-slate-900 via-primary-600 to-accent-600 dark:from-white dark:via-primary-400 dark:to-accent-400 bg-clip-text text-transparent">
              {t('appName', 'دوائي')} <span className="text-xs font-normal px-1.5 py-0.5 rounded-full bg-primary-100 dark:bg-primary-950/60 text-primary-600 dark:text-primary-400 font-sans">Dawaya</span>
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium -mt-1">{t('appSubtitle', 'منظومة الدواء الذكية')}</span>
          </div>
        </Link>

        {/* Navigation Links - Desktop */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/60 dark:bg-slate-800/60 p-1.5 rounded-full border border-slate-200/50 dark:border-slate-700/50 text-sm font-medium">
          <Link to="/" className="px-4 py-2 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition text-slate-700 dark:text-slate-200">
            {t('nav.home', 'الرئيسية')}
          </Link>
          <Link to="/search" className="px-3.5 py-2 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <Search className="w-4 h-4 text-primary-500" />
            {t('nav.search', 'البحث عن دواء')}
          </Link>
          <Link to="/drug-checker" className="px-3 py-2 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition text-red-600 dark:text-red-400 font-semibold flex items-center gap-1">
            <Activity className="w-4 h-4" />
            {t('nav.drugChecker', 'فاحص التفاعلات')}
          </Link>
          <Link to="/shortage-radar" className="px-3 py-2 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition text-amber-600 dark:text-amber-400 font-semibold flex items-center gap-1">
            <AlertTriangle className="w-4 h-4" />
            {t('nav.shortageRadar', 'رادار النواقص')}
          </Link>
          <Link to="/pharmacies" className="px-3.5 py-2 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-secondary-500" />
            {t('nav.pharmacies', 'الصيدليات')}
          </Link>
          <Link to="/prescription" className="px-3.5 py-2 rounded-full hover:bg-white dark:hover:bg-slate-700 hover:shadow-sm transition text-slate-700 dark:text-slate-200 flex items-center gap-1.5 text-accent-600 dark:text-accent-400 font-semibold">
            <FileText className="w-4 h-4" />
            {t('nav.prescription', 'رفع روشتة')}
          </Link>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Voice Search Button */}
          <button
            onClick={onOpenVoice}
            className="p-2.5 rounded-full bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 hover:scale-105 transition shadow-sm border border-red-200 dark:border-red-800"
            title={t('hero.btnVoiceSearch', 'البحث الصوتي الذكي')}
          >
            <Mic className="w-4 h-4 animate-pulse" />
          </button>

          {/* AR Pill ID Button */}
          <button
            onClick={onOpenPillId}
            className="p-2.5 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 hover:scale-105 transition shadow-sm border border-purple-200 dark:border-purple-800"
            title={t('innovations.pillIdTitle', 'التعرف على شكل الدواء')}
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => toggleLanguage(lang === 'ar' ? 'en' : 'ar')}
            className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-300 flex items-center gap-1 text-xs font-bold"
            title="Language / اللغة"
          >
            <Globe className="w-4 h-4 text-primary-500" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-600 dark:text-slate-300"
            title="الوضع الليلي"
          >
            {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>

          {/* Cart Icon */}
          <Link
            to="/cart"
            className="relative p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition text-slate-700 dark:text-slate-200"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center ring-2 ring-white dark:ring-slate-900 shadow-md">
                {totalCartCount}
              </span>
            )}
          </Link>

          {/* User Account Link */}
          {user?.role === 'admin' ? (
            <Link
              to="/admin"
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium text-xs shadow-lg shadow-purple-500/25 transition"
            >
              <Shield className="w-4 h-4" />
              {t('nav.admin', 'آدمن')}
            </Link>
          ) : user?.role === 'pharmacist' ? (
            <Link
              to="/pharmacist"
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-secondary-600 hover:bg-secondary-700 text-white font-medium text-xs shadow-lg shadow-secondary-500/25 transition"
            >
              <Stethoscope className="w-4 h-4" />
              {t('nav.pharmacist', 'صيدلي')}
            </Link>
          ) : (
            <Link
              to="/dashboard"
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-medium text-xs shadow-lg shadow-primary-500/25 transition"
            >
              <User className="w-4 h-4" />
              {t('nav.dashboard', 'حسابي')}
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-3 backdrop-blur-xl">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-800 dark:text-slate-200 font-medium">{t('nav.home', 'الرئيسية')}</Link>

          <button
            onClick={() => { setMobileMenuOpen(false); onOpenVoice(); }}
            className="w-full text-right py-2 text-red-600 dark:text-red-400 font-bold flex items-center gap-2"
          >
            🎤 {t('hero.btnVoiceSearch', 'البحث والطلب الصوتي المباشر')}
          </button>

          <Link to="/drug-checker" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-red-500 font-bold">💊 {t('nav.drugChecker', 'فاحص التفاعلات الدوائية')}</Link>
          <Link to="/shortage-radar" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-amber-500 font-bold">🚨 {t('nav.shortageRadar', 'رادار نواقص الدواء والبدائل')}</Link>
          <Link to="/order-tracking" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-emerald-500 font-bold">🚴 {t('nav.orders', 'تتبع الطلب اللحظي للدليفري')}</Link>
          <Link to="/insurance" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-blue-500 font-bold">💳 {t('nav.insurance', 'حاسبة التأمين الطبي')}</Link>
          <Link to="/search" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-800 dark:text-slate-200 font-medium">{t('nav.search', 'البحث عن دواء')}</Link>
          <Link to="/pharmacies" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-800 dark:text-slate-200 font-medium">{t('nav.pharmacies', 'الصيدليات القريبة')}</Link>
          <Link to="/prescription" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-accent-600 font-semibold">📸 {t('nav.prescription', 'رفع روشتة بالذكاء الاصطناعي')}</Link>
          <Link to="/reminders" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-purple-600 font-medium">{t('nav.reminders', 'منبه الجرعات')}</Link>
          <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-primary-600 font-bold">{t('nav.dashboard', 'لوحة التحكم والمستندات')}</Link>
          <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 mt-1 text-center rounded-xl bg-primary-500 text-white font-bold text-sm">{t('nav.login', 'تسجيل الدخول / حساب جديد')}</Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
