"use client";

import { CircleCheckBig, CircleX, Calendar, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  percentage: string;
  trend: "up" | "down";
  color: string;
  icon: React.ComponentType<{ size?: number }>;
}

function StatCard({ title, value, percentage, trend, color, icon: Icon }: StatCardProps) {
  const styleMap: Record<string, { gradient: string; iconBg: string; iconColor: string; accentColor: string }> = {
    green: {
      gradient: "from-emerald-50 via-teal-50 to-cyan-50",
      iconBg: "bg-gradient-to-br from-emerald-400 to-teal-500",
      iconColor: "text-white",
      accentColor: "text-emerald-600",
    },
    red: {
      gradient: "from-rose-50 via-pink-50 to-red-50",
      iconBg: "bg-gradient-to-br from-rose-400 to-red-500",
      iconColor: "text-white",
      accentColor: "text-rose-600",
    },
    blue: {
      gradient: "from-blue-50 via-indigo-50 to-purple-50",
      iconBg: "bg-gradient-to-br from-blue-400 to-indigo-500",
      iconColor: "text-white",
      accentColor: "text-blue-600",
    },
  };

  const styles = styleMap[color];

  return (
    <div
      className={`bg-gradient-to-br ${styles.gradient} rounded-2xl shadow-lg border border-slate-200 p-6 transform hover:scale-105 hover:shadow-xl transition-all duration-200 cursor-pointer`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-slate-600 text-sm font-medium mb-2">{title}</p>
          <p className={`text-5xl font-bold ${styles.accentColor}`}>{value}</p>
        </div>
        <div className={`${styles.iconBg} rounded-xl p-3 shadow-md ${styles.iconColor}`}>
          <Icon size={40} />
        </div>
      </div>
      <div className="flex items-center gap-2 text-slate-600">
        {trend === "up" ? (
          <ArrowUpRight className="w-4 h-4 text-green-500" />
        ) : (
          <ArrowDownRight className="w-4 h-4 text-red-500" />
        )}
        <span className="text-sm font-medium">{percentage}</span>
      </div>
    </div>
  );
}

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        title="Completed Today"
        value={34}
        percentage="+12% from yesterday"
        trend="up"
        color="green"
        icon={CircleCheckBig}
      />
      <StatCard
        title="Cancelled Today"
        value={5}
        percentage="-3% from yesterday"
        trend="down"
        color="red"
        icon={CircleX}
      />
      <StatCard
        title="Total Appointments"
        value={50}
        percentage="+8% from last week"
        trend="up"
        color="blue"
        icon={Calendar}
      />
    </div>
  );
}