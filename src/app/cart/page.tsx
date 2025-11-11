"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import CartSummary from "@/components/CartSummary";
import { useCart } from "@/hooks/useCart";
import Link from "next/link";

export default function CartPage() {
  const { data: coupons = [] } = useQuery({
    queryKey: ["coupons"],
    queryFn: api.getCoupons,
  });
  const { data: discountRules } = useQuery({
    queryKey: ["discountRules"],
    queryFn: api.getDiscountRules,
  });

  const { cart, undo, applyCoupon, setDiscountRules, calculateTotal } = useCart();

  useEffect(() => {
    if (discountRules) setDiscountRules(discountRules);
  }, [discountRules]);

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10">
      <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">Your cart is empty.</p>
      ) : (
        <CartSummary
          cart={cart}
          total={calculateTotal()}
          onUndo={undo}
          onApplyCoupon={(code: string) => applyCoupon(code, coupons)}
        />
      )}

      <Link
        href="/"
        className="block text-center mt-6 text-green-700 font-semibold hover:underline"
      >
        ← Continue Shopping
      </Link>
    </div>
  );
}
