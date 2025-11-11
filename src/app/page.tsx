"use client";

import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import ProductCard from "@/components/ProductCard";
import SearchBar from "@/components/SearchBar";
import CartSummary from "@/components/CartSummary";
import { useCart } from "@/hooks/useCart";

export default function Home() {
  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: api.getProducts,
  });

  const { data: coupons = [] } = useQuery({
    queryKey: ["coupons"],
    queryFn: api.getCoupons,
  });

  const { data: discountRules } = useQuery({
    queryKey: ["discountRules"],
    queryFn: api.getDiscountRules,
  });

  const {
    cart,
    addItem,
    removeItem, 
    
    applyCoupon,
    setDiscountRules,
    calculateTotal,
  } = useCart();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("none");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (discountRules) setDiscountRules(discountRules);
  }, [discountRules]);

  
  const handleClearCart = () => {
    localStorage.removeItem("cart");
    window.location.reload(); 
  };

  const filtered = products
    .filter((p: any) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p: any) => (filter === "all" ? true : p.category === filter))
    .sort((a: any, b: any) =>
      sort === "asc"
        ? a.price - b.price
        : sort === "desc"
        ? b.price - a.price
        : 0
    );

  return (
    <div className="max-w-6xl mx-auto p-6">
      

    
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
        <SearchBar search={search} setSearch={setSearch} />
        <div className="flex gap-3">
          <select
            onChange={(e) => setSort(e.target.value)}
            className="border px-3 py-2 rounded-lg"
          >
            <option value="none">Sort by</option>
            <option value="asc">Price: Low → High</option>
            <option value="desc">Price: High → Low</option>
          </select>
          <select
            onChange={(e) => setFilter(e.target.value)}
            className="border px-3 py-2 rounded-lg"
          >
            <option value="all">All</option>
            <option value="Fruits">Fruits</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Dairy">Dairy</option>
          </select>
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((product: any) => (
          <ProductCard key={product.id} product={product} onAdd={addItem} />
        ))}
      </div>

      
      <div className="mt-10">
        <CartSummary
          cart={cart}
          total={calculateTotal()}
          onRemoveItem={removeItem} 
          onClearCart={handleClearCart} 
          onApplyCoupon={(code: string) => applyCoupon(code, coupons)}
        />
      </div>
    </div>
  );
}
