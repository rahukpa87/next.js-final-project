"use client";
import { useState } from "react";

export default function CartSummary({
  cart,
  total,
  onRemoveItem,  
  onClearCart,    
  onApplyCoupon,
}: any) {
  const [code, setCode] = useState("");

  return (
    <div className="bg-gray-50 p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold mb-4">Cart Summary</h2>

      {cart.length > 0 ? (
        cart.map((item: any, index: number) => (
          <div
            key={item.cartItemId ?? `${item.id}-${index}`}
            className="flex justify-between items-center border-b py-2"
          >
            <div className="flex flex-col">
              <span>{item.name}</span>
              <span className="text-sm text-gray-500">₹{item.price}</span>
            </div>

            <button
              onClick={() => onRemoveItem(item.id)}
              className="text-red-500 hover:text-red-700 text-sm"
            >
              Remove
            </button>
          </div>
        ))
      ) : (
        <p className="text-gray-500 text-center py-3">Your cart is empty.</p>
      )}

      {/* Coupon and Total */}
      <div className="mt-4 flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="Enter coupon code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="border rounded-lg px-3 py-2 flex-1"
        />

        <button
          onClick={onClearCart}
          disabled={cart.length === 0}
          className={`px-4 py-2 rounded-lg text-white ${
            cart.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-yellow-600 hover:bg-yellow-700"
          }`}
        >
          Remove All
        </button>

        <button
          onClick={() => {
            if (code.trim() === "") return;
            onApplyCoupon(code);
            setCode("");
          }}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          Apply
        </button>
      </div>

      <p className="text-right font-semibold mt-4 text-lg">
        Total: ₹{total.toFixed(2)}
      </p>
    </div>
  );
}
