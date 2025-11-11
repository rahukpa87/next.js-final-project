"use client";
import { useState, useEffect, useRef } from "react";
import toast from "react-hot-toast";

export function useCart() {
  const [cart, setCart] = useState<any[]>([]);
  const [lastAction, setLastAction] = useState<any | null>(null);
  const [coupon, setCoupon] = useState<any | null>(null);
  const [discountRules, _setDiscountRules] = useState<{ threshold: number; percent: number }>({
    threshold: 0,
    percent: 0,
  });

  const isMounted = useRef(false);

  
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
    isMounted.current = true;
  }, []);

  
  useEffect(() => {
    if (isMounted.current) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);

  
  const addItem = (item: any) => {
    setCart((prev) => [...prev, item]);
    setLastAction({ type: "add", item });
    toast.success(`${item.name} added to cart`);
  };

  
  const removeItem = (id: number) => {
    const removed = cart.find((p) => p.id === id);
    if (!removed) return;
    setCart((prev) => prev.filter((p) => p.id !== id));
    setLastAction({ type: "remove", item: removed });
    toast.error(`${removed.name} removed from cart`);
  };


  const clearCart = () => {
    if (cart.length === 0) {
      toast("Cart is already empty 🧺");
      return;
    }
    setLastAction({ type: "clear", items: [...cart] });
    setCart([]);
    toast("Cart cleared 🧹");
  };

  
  const undo = () => {
    if (!lastAction) {
      toast("Nothing to undo!", { icon: "ℹ️" });
      return;
    }

    if (lastAction.type === "add") {
      setCart((prev) => prev.filter((p) => p.id !== lastAction.item.id));
      toast("Undo: removed last added item", { icon: "↩️" });
    } else if (lastAction.type === "remove") {
      setCart((prev) => [...prev, lastAction.item]);
      toast.success(`Restored ${lastAction.item.name}`);
    } else if (lastAction.type === "clear") {
      setCart(lastAction.items);
      toast.success("Undo: restored your cart 🛒");
    }

    setLastAction(null);
  };

  
  const applyCoupon = (code: string, coupons: any[]) => {
    const found = coupons.find(
      (c) => c.code.toUpperCase() === code.trim().toUpperCase()
    );
    if (found) {
      setCoupon(found);
      toast.success(`Coupon "${code}" applied 🎉`);
    } else {
      toast.error("Invalid coupon code!");
    }
  };


  const setDiscountRules = (rules: any) => {
    
    if (JSON.stringify(rules) !== JSON.stringify(discountRules)) {
      _setDiscountRules(rules);
    }
  };

  
  const calculateTotal = () => {
    let total = cart.reduce((sum, item) => sum + item.price, 0);

  
    if (discountRules && total >= discountRules.threshold) {
      total -= (discountRules.percent / 100) * total;
    }

    
    if (coupon) {
      if (coupon.type === "percent") total -= (coupon.value / 100) * total;
      else total -= coupon.value;
    }

    return Math.max(total, 0);
  };

  return {
    cart,
    addItem,
    removeItem,
    clearCart, 
    undo,
    applyCoupon,
    setDiscountRules, 
    calculateTotal,
  };
}
