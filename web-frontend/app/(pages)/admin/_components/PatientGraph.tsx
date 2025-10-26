"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";

const dataDay = [
  { date: "Mon", patients: 12 },
  { date: "Tue", patients: 18 },
  { date: "Wed", patients: 15 },
  { date: "Thu", patients: 20 },
  { date: "Fri", patients: 10 },
  { date: "Sat", patients: 8 },
  { date: "Sun", patients: 5 },
];

const dataMonth = [
  { month: "Jan", patients: 120 },
  { month: "Feb", patients: 130 },
  { month: "Mar", patients: 115 },
  { month: "Apr", patients: 140 },
  { month: "May", patients: 150 },
  { month: "June", patients: 115 },
  { month: "July", patients: 140 },
  { month: "Aug", patients: 150 },
];

const dataYear = [
  { year: "2021", patients: 1200 },
  { year: "2022", patients: 1350 },
  { year: "2023", patients: 1450 },
];

export default function PatientGraph() {
  const [filter, setFilter] = useState<"day" | "month" | "year">("day");

  const chartData =
    filter === "day" ? dataDay : filter === "month" ? dataMonth : dataYear;
  const xKey = filter === "day" ? "date" : filter === "month" ? "month" : "year";

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <TrendingUp className="w-6 h-6 text-teal-600" />
          <h2 className="text-xl font-bold text-slate-800">Patients Over Time</h2>
        </div>
        <div className="flex gap-2">
          {(["day", "month", "year"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                filter === f
                  ? "bg-teal-600 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey={xKey} stroke="#64748b" />
          <YAxis stroke="#64748b" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="patients"
            stroke="#14b8a6"
            strokeWidth={3}
            dot={{ fill: "#14b8a6", r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}