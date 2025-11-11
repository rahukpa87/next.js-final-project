"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
    
        <Link href="/" className="text-2xl font-bold tracking-wide">
          GroceryStore
        </Link>

        
        
      </div>
    </nav>
  );
}
