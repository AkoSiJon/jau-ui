"use client";

import { useState } from "react";
import SearchFilter from "@/app/(pages)/admin/pos/pharmacy/_components/SearchFilter";
import type { Medicine } from "@/app/(pages)/admin/pos/pharmacy/page";

const MOCK_MEDICINES: Medicine[] = [
  { id: "1", name: "Paracetamol 500mg", price: 5.5, stock: 100, category: "Pain Relief" },
  { id: "2", name: "Ibuprofen 400mg", price: 8.0, stock: 50, category: "Pain Relief" },
  { id: "3", name: "Amoxicillin 500mg", price: 12.5, stock: 30, category: "Antibiotic" },
  { id: "4", name: "Cetirizine 10mg", price: 6.0, stock: 75, category: "Antihistamine" },
  { id: "5", name: "Omeprazole 20mg", price: 15.0, stock: 40, category: "Antacid" },
];

interface Props {
  onAddToCart: (medicine: Medicine) => void;
}

export default function MedicineList({ onAddToCart }: Props) {
  const [medicines] = useState<Medicine[]>(MOCK_MEDICINES);
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>(MOCK_MEDICINES);

  return (
    <div className="bg-white rounded-xl shadow-sm">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold mb-4">Medicines</h2>
        <SearchFilter
          medicines={medicines}
          onFilterChange={setFilteredMedicines}
        />
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMedicines.map((medicine) => (
            <div
              key={medicine.id}
              className="border rounded-lg p-4 hover:border-teal-500 transition-colors cursor-pointer"
              onClick={() => onAddToCart(medicine)}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-lg">{medicine.name}</h3>
                  <p className="text-sm text-gray-500">{medicine.category}</p>
                </div>
                <span className="text-lg font-bold text-teal-600">
                  ₱{medicine.price.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span
                  className={`text-sm ${
                    medicine.stock < 10
                      ? "text-red-600 font-semibold"
                      : "text-gray-600"
                  }`}
                >
                  Stock: {medicine.stock}
                </span>
                <button
                  className="px-4 py-1 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(medicine);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}