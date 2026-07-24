import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, MapPin, CreditCard, ShieldCheck, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalAmount } = useCart();
  const [orderType, setOrderType] = useState('delivery'); // delivery or reservation
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [address, setAddress] = useState('شارع 9، مبنى 42، المعادي، القاهرة');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const deliveryFee = orderType === 'reservation' ? 0 : 15;
  const grandTotal = totalAmount + deliveryFee;

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      clearCart();
      toast.success('تم إرسال طلبك بنجاح! تتبع حالة التوصيل من حسابك ✨');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-3">
        <ShoppingBag className="w-8 h-8 text-primary-500" />
        سلة الدواء وإتمام الحجز
      </h1>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 space-y-4 shadow-xl">
          <div className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 flex items-center justify-center mx-auto text-3xl">
            🛒
          </div>
          <h2 className="font-extrabold text-xl text-slate-800 dark:text-slate-200">سلتك فارغة حالياً</h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">تصفح الأدوية أو ارفع صورة الروشتة لإضافة الأدوية المطلوبة فوراً إلى السلة</p>
          <button
            onClick={() => navigate('/search')}
            className="px-6 py-3 rounded-2xl bg-primary-500 text-white font-bold text-xs hover:bg-primary-600 shadow-md transition"
          >
            تصفح الأدوية الآن
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Delivery Mode Selector */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-md flex items-center gap-4">
              <button
                onClick={() => setOrderType('delivery')}
                className={`flex-1 py-3 px-4 rounded-2xl font-bold text-xs transition flex items-center justify-center gap-2 ${
                  orderType === 'delivery'
                    ? 'bg-primary-500 text-white shadow-md shadow-primary-500/25'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>🛵 توصيل للمنزل (خلال 30 دقيقة)</span>
              </button>
              <button
                onClick={() => setOrderType('reservation')}
                className={`flex-1 py-3 px-4 rounded-2xl font-bold text-xs transition flex items-center justify-center gap-2 ${
                  orderType === 'reservation'
                    ? 'bg-secondary-500 text-white shadow-md shadow-secondary-500/25'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>🏪 حجز واستلام من الصيدلية</span>
              </button>
            </div>

            {/* Items */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700 text-xs font-bold text-slate-500">
                <span>عناصر السلة ({cartItems.length})</span>
                <button onClick={clearCart} className="text-red-500 hover:underline">تفريغ السلة</button>
              </div>

              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={item.nameAr} className="w-14 h-14 rounded-xl object-cover" />
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">{item.nameAr || item.name}</h4>
                        <div className="text-xs text-primary-600 font-semibold">{item.pharmacyName}</div>
                        <div className="text-xs font-black text-slate-900 dark:text-slate-100 mt-1">{item.price} ج.م</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 bg-white dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                        <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-600">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono font-bold text-xs px-2">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-slate-600">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button onClick={() => removeFromCart(item.id)} className="p-2 text-slate-400 hover:text-red-500 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Checkout Summary */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-xl space-y-6 h-fit">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-700 pb-3">
              ملخص الطلب والحساب
            </h3>

            {/* Address input */}
            {orderType === 'delivery' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary-500" /> عنوان التوصيل
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:outline-none dark:text-white"
                />
              </div>
            )}

            {/* Payment options */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <CreditCard className="w-3.5 h-3.5 text-secondary-500" /> طريقة الدفع
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                    paymentMethod === 'cash' ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-600' : 'border-slate-200 dark:border-slate-700 text-slate-600'
                  }`}
                >
                  💵 الدفع عند الاستلام
                </button>
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition ${
                    paymentMethod === 'card' ? 'border-primary-500 bg-primary-50 dark:bg-primary-950 text-primary-600' : 'border-slate-200 dark:border-slate-700 text-slate-600'
                  }`}
                >
                  💳 بطاقة ائتمان / ميزة
                </button>
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-700 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>مجموع الأدوية:</span>
                <span className="font-bold">{totalAmount} ج.م</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>رسوم التوصيل:</span>
                <span className="font-bold">{deliveryFee} ج.م</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-700">
                <span>الإجمالي الكلي:</span>
                <span className="text-primary-600 dark:text-primary-400">{grandTotal} ج.م</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={submitting}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white font-extrabold text-sm shadow-xl shadow-primary-500/25 transition disabled:opacity-50"
            >
              {submitting ? 'جاري تأكيد الطلب مع الصيدلية...' : 'تأكيد وإرسال الطلب الآن ✨'}
            </button>

            <div className="text-[10px] text-center text-slate-400 flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              ضمان الأدوية الأصلية والأسعار الرسمية المعتمدة
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default CartPage;
