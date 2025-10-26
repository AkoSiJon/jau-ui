"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Package } from "lucide-react";

const topMedicineData = [
  { name: "Paracetamol", value: 120 },
  { name: "Ibuprofen", value: 110 },
  { name: "Amoxicillin", value: 95 },
  { name: "Cough Syrup", value: 80 },
  { name: "Vitamin C", value: 70 },
];

const COLORS = ["#3b82f6", "#f97316", "#16a34a", "#eab308", "#8b5cf6"];

export default function TopMedicine() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <Package className="w-6 h-6 text-teal-600" />
        <h2 className="text-xl font-bold text-slate-800">Top 5 Sold Medicines</h2>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={topMedicineData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label={({ name, value }) => `${name}: ${value}`}
            labelLine={{ stroke: "#64748b" }}
          >
            {topMedicineData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number) => `${value} sold`}
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}