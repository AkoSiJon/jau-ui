"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieLabelRenderProps,
} from "recharts";
import { Activity } from "lucide-react";

const diagnosisData = [
  { name: "Flu", value: 40 },
  { name: "Hypertension", value: 25 },
  { name: "Diabetes", value: 20 },
  { name: "Asthma", value: 10 },
  { name: "Allergy", value: 5 },
];

const COLORS = ["#f97316", "#3b82f6", "#16a34a", "#eab308", "#8b5cf6"];

export default function DiagnosisGraph() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-6">
        <Activity className="w-6 h-6 text-teal-600" />
        <h2 className="text-xl font-bold text-slate-800">Top 5 Diagnoses</h2>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={diagnosisData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            label={(props: PieLabelRenderProps) => {
              const { name, percent } = props as any;
              return `${name} ${(percent * 100).toFixed(0)}%`;
            }}
            labelLine={{ stroke: "#64748b" }}
          >
            {diagnosisData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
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