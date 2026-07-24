import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('dawaya_cart');
    return saved ? JSON.parse(saved) : [
      {
        id: 'med-1',
        name: 'Panadol Extra',
        nameAr: 'بانادول إكسترا',
        price: 45,
        quantity: 2,
        pharmacyName: 'صيدلية العزبي - المعادي',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('dawaya_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (medicine, pharmacyName = 'صيدلية العزبي') => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === (medicine._id || medicine.id));
      if (existing) {
        toast.success(`تم زيادة كمية ${medicine.nameAr || medicine.name}`);
        return prev.map(item =>
          item.id === (medicine._id || medicine.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      toast.success(`تم إضافة ${medicine.nameAr || medicine.name} إلى السلة`);
      return [...prev, {
        id: medicine._id || medicine.id,
        name: medicine.name,
        nameAr: medicine.nameAr,
        price: medicine.price,
        quantity: 1,
        pharmacyName,
        image: medicine.image
      }];
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast.error('تم إزالة الدواء من السلة');
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const clearCart = () => setCartItems([]);

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, totalAmount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
