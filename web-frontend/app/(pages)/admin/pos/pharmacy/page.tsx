"use client";

import { useState } from "react";
import MedicineList from "@/app/(pages)/admin/pos/pharmacy/_components/MedicineList";
import Cart from "@/app/(pages)/admin/pos/pharmacy/_components/Cart";
import Receipt from "@/app/(pages)/admin/pos/pharmacy/_components/Receipt";

export interface Medicine {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export interface CartItem extends Medicine {
  quantity: number;
}

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<any>(null);

  const addToCart = (medicine: Medicine) => {
    const existing = cart.find((item) => item.id === medicine.id);
    
    if (existing) {
      if (existing.quantity >= medicine.stock) {
        alert("Insufficient stock");
        return;
      }
      setCart(
        cart.map((item) =>
          item.id === medicine.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...medicine, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      setCart(cart.filter((item) => item.id !== id));
    } else {
      setCart(
        cart.map((item) =>
          item.id === id ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    const transaction = {
      id: `TXN-${Date.now()}`,
      date: new Date().toISOString(),
      items: cart,
      subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      tax: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 0.12,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 1.12,
    };

    setLastTransaction(transaction);
    setShowReceipt(true);
    
    // TODO: Save to transactions table
    // saveTransaction(transaction);
    
    // Clear cart
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Point of Sale</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Medicine List */}
          <div className="lg:col-span-2">
            <MedicineList onAddToCart={addToCart} />
          </div>

          {/* Cart */}
          <div className="lg:col-span-1">
            <Cart
              items={cart}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>

      {/* Receipt Modal */}
      {showReceipt && lastTransaction && (
        <Receipt
          transaction={lastTransaction}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </div>
  );
}