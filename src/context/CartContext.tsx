import { useState } from "react";
import toast from "react-hot-toast";

export function useCart() {
  const [cart, setCart] = useState<any[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("cart");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // 🟢 Save cart to localStorage whenever it changes
  const saveCart = (newCart: any[]) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const addItem = (product: any) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      toast("Item already in cart");
      return;
    }
    const newCart = [...cart, product]; // ✅ store entire product
    saveCart(newCart);
    toast.success(`${product.name} added to cart`);
  };

  const undo = () => {
    if (cart.length === 0) return;
    const newCart = cart.slice(0, -1);
    saveCart(newCart);
    toast.success("Last action undone");
  };

  const calculateTotal = () =>
    cart.reduce((sum, item) => sum + Number(item.price), 0);

  return { cart, addItem, undo, calculateTotal };
}
