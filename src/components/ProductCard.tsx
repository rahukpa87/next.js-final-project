"use client";


export default function ProductCard({ product, onAdd }: any) {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition p-4 flex flex-col">
      <img src={product.image} alt={product.name} className="h-40 w-full object-cover rounded-lg" />
      <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
      <p className="text-green-700 font-medium">₹{product.price}</p>
      <p className="text-gray-500 text-sm">{product.category}</p>
      <button
        onClick={() => onAdd(product)}
        className="mt-auto bg-green-600 text-white rounded-lg px-4 py-2 hover:bg-green-700"
      >
        Add to Cart
      </button>
    </div>
  );
}

