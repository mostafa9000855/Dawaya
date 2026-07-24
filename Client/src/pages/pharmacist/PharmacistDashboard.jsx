import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Stethoscope, Package, Clock, CheckCircle2, XCircle, AlertTriangle, Plus, Search, MessageSquare, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { mockMedicines } from '../../services/medicineService';

export const PharmacistDashboard = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('orders');
  const [stockList, setStockList] = useState(mockMedicines);

  const pendingOrders = [
    {
      id: 'DWY-98214',
      patient: 'أحمد محمود',
      phone: '+201001234567',
      type: 'توصيل للمنزل 🛵',
      items: ['بانادول إكسترا 500 ملجم (عدد 2)', 'أوجمنتين 1 جرام (عدد 1)'],
      total: 200,
      time: 'منذ 10 دقائق',
      status: 'pending'
    },
    {
      id: 'DWY-44102',
      patient: 'مريم علي',
      phone: '+201005558899',
      type: 'حجز واستلام 🏪',
      items: ['كليكسان 40 ملجم (عدد 1)'],
      total: 280,
      time: 'منذ 25 دقيقة',
      status: 'pending'
    }
  ];

  const handleUpdateStock = (id, newQty) => {
    setStockList(prev => prev.map(item => {
      if (item._id === id) {
        toast.success(`تم تحديث مخزون ${item.nameAr} إلى ${newQty} عبوة`);
        return { ...item, quantity: newQty, shortageRisk: newQty < 5 ? 'high' : 'low' };
      }
      return item;
    }));
  };

  const handleApproveOrder = (orderId) => {
    toast.success(`تم تأكيد الطلب ${orderId} وتوجيهه للتحضير والتعبئة ✨`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Pharmacist Header */}
      <div className="bg-gradient-to-r from-secondary-700 via-secondary-600 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-3xl">
            👨‍⚕️
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">{user?.name || 'د. عمر خالد (صيدلي)'}</h1>
              <span className="bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-xs font-bold">صيدلي معتمد</span>
            </div>
            <p className="text-xs text-emerald-100 mt-1">صيدلية العزبي - فرع المعادي | رخصة رقم: PH-EG-10293</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-center bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20">
            <div className="text-xl font-black">12</div>
            <div className="text-[10px] text-emerald-100">طلبات اليوم</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-md p-3.5 rounded-2xl border border-white/20">
            <div className="text-xl font-black">98%</div>
            <div className="text-[10px] text-emerald-100">معدل التوفر</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveSection('orders')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeSection === 'orders' ? 'bg-secondary-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          <Package className="w-4 h-4" /> الطلبات والحجوزات الواردة (2)
        </button>
        <button
          onClick={() => setActiveSection('inventory')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeSection === 'inventory' ? 'bg-secondary-600 text-white' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100'
          }`}
        >
          <Stethoscope className="w-4 h-4" /> إدارة مخزون الأدوية
        </button>
      </div>

      {/* Incoming Orders Section */}
      {activeSection === 'orders' && (
        <div className="space-y-4">
          <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">طلبات المرضى الفورية الباحثة عن توفر الدواء</h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pendingOrders.map((ord) => (
              <div key={ord.id} className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                  <div>
                    <span className="font-mono text-xs font-bold text-secondary-600 dark:text-secondary-400">{ord.id}</span>
                    <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{ord.patient}</h4>
                    <span className="text-xs text-slate-400 font-mono">{ord.phone}</span>
                  </div>
                  <div className="text-left">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                      {ord.type}
                    </span>
                    <div className="text-[11px] text-slate-400 mt-1">{ord.time}</div>
                  </div>
                </div>

                <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                  <div className="font-bold">الأدوية المطلوبة:</div>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-500 font-medium">
                    {ord.items.map((it, idx) => <li key={idx}>{it}</li>)}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
                  <div className="text-sm font-black text-slate-900 dark:text-white">{ord.total} ج.م</div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApproveOrder(ord.id)}
                      className="px-4 py-2 rounded-xl bg-secondary-600 hover:bg-secondary-700 text-white font-bold text-xs shadow-md transition flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" /> قبول وتأكيد التوفر
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inventory Management Section */}
      {activeSection === 'inventory' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">تحديث كميات وأسعار الأدوية بالصيدلية</h3>
            <span className="text-xs text-slate-500">إجمالي الأدوية بالمخزون: {stockList.length} دواء</span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {stockList.map((item) => (
              <div key={item._id} className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.nameAr} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{item.nameAr} ({item.name})</h4>
                    <span className="text-xs text-slate-400 font-mono">{item.dosage} • السعر الرسمي: {item.price} ج.م</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">الكمية:</span>
                    <input
                      type="number"
                      defaultValue={15}
                      onChange={(e) => handleUpdateStock(item._id, parseInt(e.target.value))}
                      className="w-16 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-1 text-xs font-mono font-bold text-center dark:text-white"
                    />
                  </div>

                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    متوفر بالمخزون
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default PharmacistDashboard;
