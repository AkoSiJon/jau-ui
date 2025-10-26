"use client";

import { useState, useEffect } from "react";
import type { Medicine } from "../page";

interface Props {
  medicines: Medicine[];
  onFilterChange: (filtered: Medicine[]) => void;
}

export default function SearchFilter({ medicines, onFilterChange }: Props) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const categories = ["all", ...Array.from(new Set(medicines.map((m) => m.category)))];

  useEffect(() => {
    let filtered = medicines;

    if (search) {
      filtered = filtered.filter((m) =>
        m.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "all") {
      filtered = filtered.filter((m) => m.category === category);
    }

    onFilterChange(filtered);
  }, [search, category, medicines, onFilterChange]);

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <input
        type="text"
        placeholder="Search medicines..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat === "all" ? "All Categories" : cat}
          </option>
        ))}
      </select>
    </div>
  );
}
