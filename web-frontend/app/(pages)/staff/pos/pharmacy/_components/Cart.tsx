"use client";

import { useState } from "react";
import type { CartItem } from "../page";

interface Props {
  items: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export default function Cart({ items, onUpdateQuantity, onRemove, onCheckout }: Props) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax;

  return (
    <div className="bg-white rounded-xl shadow-sm sticky top-6">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold">Cart ({items.length})</h2>
      </div>

      <div className="p-6 max-h-96 overflow-y-auto">
        {items.length === 0 ? (
          <p className="text-center text-gray-500 py-8">Cart is empty</p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="border-b pb-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-sm text-gray-500">₱{item.price.toFixed(2)} each</p>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                      }
                      className="w-8 h-8 rounded border hover:bg-gray-100"
                    >
                      -
                    </button>

                    <input
                      type="number"
                      min={1}
                      max={item.stock}
                      value={item.quantity}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        if (!isNaN(value) && value >= 1 && value <= item.stock) {
                          onUpdateQuantity(item.id, value);
                        }
                      }}
                      className="w-16 text-center border rounded-lg py-1"
                    />

                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, Math.min(item.stock, item.quantity + 1))
                      }
                      className="w-8 h-8 rounded border hover:bg-gray-100"
                      disabled={item.quantity >= item.stock}
                    >
                      +
                    </button>
                  </div>

                  <span className="font-semibold">
                    ₱{(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {items.length > 0 && (
        <div className="p-6 border-t space-y-3">
          <div className="flex justify-between text-sm">
            <span>Subtotal:</span>
            <span>₱{subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Tax (12%):</span>
            <span>₱{tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t pt-3">
            <span>Total:</span>
            <span>₱{total.toFixed(2)}</span>
          </div>
          <button
            onClick={onCheckout}
            className="w-full py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}
