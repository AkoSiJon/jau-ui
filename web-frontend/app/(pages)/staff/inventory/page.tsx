"use client";

import { useState } from "react";
import MedicineTable from "@/app/(pages)/admin/inventory/_components/MedicineTable";
import AddMedicineModal from "@/app/(pages)/admin/inventory/_components/AddMedicineModal";
import EditMedicineModal from "@/app/(pages)/admin/inventory/_components/EditMedicineModal";
import InventoryFilters from "@/app/(pages)/admin/inventory/_components/InventoryFilters";

export interface Medicine {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  reorderLevel: number;
  supplier: string;
  expiryDate: string;
  createdAt: string;
}

const MOCK_MEDICINES: Medicine[] = [
  {
    id: "1",
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    price: 5.5,
    stock: 100,
    reorderLevel: 20,
    supplier: "MedSupply Co.",
    expiryDate: "2025-12-31",
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Ibuprofen 400mg",
    category: "Pain Relief",
    price: 8.0,
    stock: 15,
    reorderLevel: 20,
    supplier: "PharmaCare",
    expiryDate: "2025-08-20",
    createdAt: "2024-02-10",
  },
  {
    id: "3",
    name: "Amoxicillin 500mg",
    category: "Antibiotic",
    price: 12.5,
    stock: 5,
    reorderLevel: 15,
    supplier: "HealthPlus",
    expiryDate: "2025-06-15",
    createdAt: "2024-01-20",
  },
];

export default function InventoryPage() {
  const [medicines, setMedicines] = useState<Medicine[]>(MOCK_MEDICINES);
  const [filteredMedicines, setFilteredMedicines] = useState<Medicine[]>(MOCK_MEDICINES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);

  const handleAdd = (medicine: Omit<Medicine, "id" | "createdAt">) => {
    const newMedicine: Medicine = {
      ...medicine,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [...medicines, newMedicine];
    setMedicines(updated);
    setFilteredMedicines(updated);
  };

  const handleEdit = (medicine: Medicine) => {
    const updated = medicines.map((m) => (m.id === medicine.id ? medicine : m));
    setMedicines(updated);
    setFilteredMedicines(updated);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this medicine?")) {
      const updated = medicines.filter((m) => m.id !== id);
      setMedicines(updated);
      setFilteredMedicines(updated);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Inventory Management</h1>
            <p className="text-gray-600 mt-1">Manage your medicine stock</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold flex items-center gap-2"
          >
            <span className="text-xl">+</span>
            Add Medicine
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-600 text-sm">Total Medicines</p>
            <p className="text-3xl font-bold mt-2">{medicines.length}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-600 text-sm">Low Stock Items</p>
            <p className="text-3xl font-bold mt-2 text-orange-600">
              {medicines.filter((m) => m.stock <= m.reorderLevel).length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-600 text-sm">Out of Stock</p>
            <p className="text-3xl font-bold mt-2 text-red-600">
              {medicines.filter((m) => m.stock === 0).length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-600 text-sm">Total Value</p>
            <p className="text-3xl font-bold mt-2 text-teal-600">
              ₱{medicines.reduce((sum, m) => sum + m.price * m.stock, 0).toFixed(2)}
            </p>
          </div>
        </div>

        {/* Filters */}
        <InventoryFilters
          medicines={medicines}
          onFilterChange={setFilteredMedicines}
        />

        {/* Table */}
        <MedicineTable
          medicines={filteredMedicines}
          onEdit={setEditingMedicine}
          onDelete={handleDelete}
        />
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddMedicineModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAdd}
        />
      )}

      {editingMedicine && (
        <EditMedicineModal
          medicine={editingMedicine}
          onClose={() => setEditingMedicine(null)}
          onSave={handleEdit}
        />
      )}
    </div>
  );
}