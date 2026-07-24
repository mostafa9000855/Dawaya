import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Pill, Mail, Lock, Eye, EyeOff, User, Phone, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('user@dawaya.com');
  const [loginPassword, setLoginPassword] = useState('password123');

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState('user');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const loggedUser = await login(loginEmail, loginPassword);
      if (loggedUser) {
        if (loggedUser.role === 'admin') navigate('/admin');
        else if (loggedUser.role === 'pharmacist') navigate('/pharmacist');
        else navigate('/dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate register — in production calls POST /api/auth/register
    setTimeout(() => {
      toast.success(`تم إنشاء حساب جديد بنجاح! مرحباً بك ${regName} 🎉`);
      setLoading(false);
      navigate('/dashboard');
    }, 1200);
  };

  const demoAccounts = [
    { label: 'مريض / مستخدم', email: 'user@dawaya.com', color: 'bg-primary-500', role: 'user' },
    { label: 'صيدلي معتمد', email: 'pharmacist@dawaya.com', color: 'bg-secondary-500', role: 'pharmacist' },
    { label: 'مدير النظام', email: 'admin@dawaya.com', color: 'bg-purple-600', role: 'admin' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-primary-50/30 to-accent-50/20 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">

        {/* Logo & Brand */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-primary-600 via-primary-500 to-accent-500 flex items-center justify-center mx-auto shadow-xl shadow-primary-500/30">
            <Pill className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-black bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            دوائي | Dawaya
          </h1>
          <p className="text-xs text-slate-500">منظومة الدواء الذكية والرعاية الصحية المتكاملة</p>
        </div>

        {/* Card */}
        <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-2xl p-6 sm:p-8 space-y-6">

          {/* Tabs */}
          <div className="flex p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl gap-1">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'login'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              تسجيل الدخول
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition ${
                activeTab === 'register'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              حساب جديد
            </button>
          </div>

          {/* Login Form */}
          {activeTab === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-primary-500" /> البريد الإلكتروني
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition"
                    placeholder="example@dawaya.com"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5 text-primary-500" /> كلمة المرور
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-extrabold text-sm shadow-xl shadow-primary-500/25 transition disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div> جاري الدخول...</>
                ) : (
                  <><ArrowRight className="w-4 h-4" /> تسجيل الدخول</>
                )}
              </button>
            </form>
          )}

          {/* Register Form */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-primary-500" /> الاسم الكامل
                  </label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition"
                    placeholder="أدخل اسمك الكامل"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition"
                    placeholder="email@..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">رقم الهاتف</label>
                  <input
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition"
                    placeholder="01xxxxxxxxx"
                  />
                </div>
                <div className="space-y-1 col-span-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">كلمة المرور</label>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-white transition"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">نوع الحساب</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegRole('user')}
                    className={`p-3 rounded-2xl border text-xs font-bold transition ${regRole === 'user' ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-700' : 'border-slate-200 dark:border-slate-700 text-slate-500'}`}
                  >
                    🩺 مريض / مستخدم
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegRole('pharmacist')}
                    className={`p-3 rounded-2xl border text-xs font-bold transition ${regRole === 'pharmacist' ? 'border-secondary-500 bg-secondary-50 dark:bg-secondary-950 text-secondary-700' : 'border-slate-200 dark:border-slate-700 text-slate-500'}`}
                  >
                    👨‍⚕️ صيدلي معتمد
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-extrabold text-sm shadow-xl shadow-primary-500/25 transition disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></div> جاري إنشاء حسابك...</>
                ) : (
                  <><Sparkles className="w-4 h-4" /> إنشاء الحساب مجاناً</>
                )}
              </button>
            </form>
          )}

          {/* Demo Quick Access Buttons */}
          <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700">
            <div className="text-xs text-slate-400 font-semibold text-center">⚡ دخول سريع لبيئة التجربة التفاعلية</div>
            <div className="grid grid-cols-3 gap-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.role}
                  onClick={async () => {
                    setLoginEmail(acc.email);
                    setLoginPassword('password123');
                    const u = await login(acc.email, 'password123');
                    if (u) {
                      if (u.role === 'admin') navigate('/admin');
                      else if (u.role === 'pharmacist') navigate('/pharmacist');
                      else navigate('/dashboard');
                    }
                  }}
                  className={`${acc.color} text-white py-2.5 rounded-2xl text-[10px] font-extrabold shadow-md hover:scale-105 transition leading-tight`}
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Trust Footer */}
        <div className="text-center text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>بياناتك مشفرة ومحمية بتشفير SSL وJWT المعتمد دولياً</span>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
