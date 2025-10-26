"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { AlertTriangle } from "lucide-react";

const inventoryData = [
  { medicine: "Paracetamol", stock: 5 },
  { medicine: "Ibuprofen", stock: 2 },
  { medicine: "Amoxicillin", stock: 0 },
  { medicine: "Cough Syrup", stock: 3 },
  { medicine: "Vitamin C", stock: 1 },
  { medicine: "Aspirin", stock: 0 },
  { medicine: "Insulin", stock: 2 },
  { medicine: "Metformin", stock: 1 },
  { medicine: "Lisinopril", stock: 0 },
  { medicine: "Omeprazole", stock: 4 },
];

const sortedData = [...inventoryData].sort((a, b) => a.stock - b.stock);

const getBarColor = (stock: number) => {
  if (stock === 0) return "#dc2626";
  if (stock <= 2) return "#f97316";
  if (stock <= 3) return "#eab308";
  return "#22c55e";
};

export default function InventoryGraph() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <AlertTriangle className="w-6 h-6 text-orange-600" />
          <h2 className="text-xl font-bold text-slate-800">Low / Out-of-Stock Medicines</h2>
        </div>
        <p className="text-sm text-slate-600">Sorted from lowest to highest stock levels</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-red-600"></div>
          <span className="text-xs text-slate-600">Out of Stock</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-orange-500"></div>
          <span className="text-xs text-slate-600">Critical (1-2)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-yellow-500"></div>
          <span className="text-xs text-slate-600">Low (3)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500"></div>
          <span className="text-xs text-slate-600">Adequate (4+)</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={sortedData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="medicine"
            angle={-45}
            textAnchor="end"
            height={100}
            interval={0}
            style={{ fontSize: "11px" }}
            stroke="#64748b"
          />
          <YAxis stroke="#64748b" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
            formatter={(value: number) => [`${value} units`, "Stock"]}
          />
          <Bar dataKey="stock" barSize={40} radius={[8, 8, 0, 0]} label={{ position: "top", fontSize: 12 }}>
            {sortedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.stock)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}