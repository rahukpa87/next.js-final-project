"use client"

export default function SearchBar({ search, setSearch }: any) {
  return (
    <input
      type="text"
      placeholder="Search items..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-green-500"
    />
  );
}
