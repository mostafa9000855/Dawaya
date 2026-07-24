import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('dawaya_user');
    return saved ? JSON.parse(saved) : {
      // Default demo user so app is functional immediately out of box
      id: 'demo-user-123',
      name: 'أحمد محمود',
      email: 'user@dawaya.com',
      role: 'user',
      phone: '+201001234567',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'
    };
  });

  const [token, setToken] = useState(() => localStorage.getItem('dawaya_token') || 'demo_jwt_token_2026');

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      if (res.data.success) {
        setUser(res.data.user);
        setToken(res.data.token);
        localStorage.setItem('dawaya_user', JSON.stringify(res.data.user));
        localStorage.setItem('dawaya_token', res.data.token);
        toast.success(`مرحباً بك مجدداً ${res.data.user.name}`);
        return res.data.user;
      }
    } catch (err) {
      // Fallback for seamless demo mode
      console.warn('Backend unavailable, logging in with role preset');
      let demoRole = 'user';
      let demoName = 'أحمد محمود (مريض)';
      if (email.includes('admin')) { demoRole = 'admin'; demoName = 'د. سارة السيد (مدير النظام)'; }
      else if (email.includes('pharmacist')) { demoRole = 'pharmacist'; demoName = 'د. عمر خالد (صيدلي)'; }

      const demoUser = {
        id: 'demo-' + Date.now(),
        name: demoName,
        email,
        role: demoRole,
        phone: '+201001234567',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'
      };
      setUser(demoUser);
      setToken('demo_token');
      localStorage.setItem('dawaya_user', JSON.stringify(demoUser));
      localStorage.setItem('dawaya_token', 'demo_token');
      toast.success(`تسجيل دخول التجربة بنجاح بدور: ${demoRole}`);
      return demoUser;
    }
  };

  const switchRole = (newRole) => {
    const roleNames = {
      user: 'أحمد محمود (مريض)',
      pharmacist: 'د. عمر خالد (صيدلية العزبي)',
      admin: 'د. سارة السيد (مديرة المنظومة)'
    };
    const updated = {
      ...user,
      role: newRole,
      name: roleNames[newRole] || user.name
    };
    setUser(updated);
    localStorage.setItem('dawaya_user', JSON.stringify(updated));
    toast.success(`تم التبديل إلى نظام: ${newRole === 'user' ? 'المريض' : newRole === 'pharmacist' ? 'الصيدلي' : 'الآدمن'}`);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('dawaya_user');
    localStorage.removeItem('dawaya_token');
    toast.success('تم تسجيل الخروج بنجاح');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
