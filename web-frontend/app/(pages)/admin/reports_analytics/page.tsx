"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  FileText,
  Download,
  Calendar,
  TrendingUp,
  Users,
  Activity,
  Package,
  DollarSign,
  Filter,
  ShoppingCart,
  AlertTriangle,
} from "lucide-react";

export default function ReportsAnalyticsPage() {
  const [dateRange, setDateRange] = useState("month");
  const [reportType, setReportType] = useState("overview");

  // Sample Data
  const appointmentTrends = [
    { month: "Jan", completed: 45, cancelled: 5, pending: 10 },
    { month: "Feb", completed: 52, cancelled: 3, pending: 8 },
    { month: "Mar", completed: 48, cancelled: 7, pending: 12 },
    { month: "Apr", completed: 61, cancelled: 4, pending: 9 },
    { month: "May", completed: 55, cancelled: 6, pending: 11 },
    { month: "Jun", completed: 58, cancelled: 2, pending: 7 },
  ];

  const patientDemographics = [
    { age: "0-18", count: 45 },
    { age: "19-35", count: 120 },
    { age: "36-50", count: 85 },
    { age: "51-65", count: 60 },
    { age: "65+", count: 40 },
  ];

  const diagnosisDistribution = [
    { name: "Flu", value: 40, color: "#f97316" },
    { name: "Hypertension", value: 25, color: "#3b82f6" },
    { name: "Diabetes", value: 20, color: "#16a34a" },
    { name: "Asthma", value: 10, color: "#eab308" },
    { name: "Others", value: 5, color: "#8b5cf6" },
  ];

  const topSellingMedicines = [
    { medicine: "Paracetamol", sold: 245, revenue: 12250, trend: "+15%" },
    { medicine: "Amoxicillin", sold: 189, revenue: 28350, trend: "+12%" },
    { medicine: "Ibuprofen", sold: 167, revenue: 10020, trend: "+8%" },
    { medicine: "Cough Syrup", sold: 143, revenue: 14300, trend: "+5%" },
    { medicine: "Vitamin C", sold: 128, revenue: 6400, trend: "+3%" },
  ];

  const transactionData = [
    { id: "T001", date: "2025-10-15", patient: "Juan Dela Cruz", type: "Consultation", amount: 500, status: "Paid" },
    { id: "T002", date: "2025-10-15", patient: "Maria Santos", type: "Pharmacy", amount: 850, status: "Paid" },
    { id: "T003", date: "2025-10-14", patient: "Jose Ramos", type: "Consultation", amount: 500, status: "Paid" },
    { id: "T004", date: "2025-10-14", patient: "Ana Reyes", type: "Pharmacy", amount: 1250, status: "Paid" },
    { id: "T005", date: "2025-10-13", patient: "Pedro Cruz", type: "Consultation", amount: 500, status: "Paid" },
    { id: "T006", date: "2025-10-13", patient: "Linda Garcia", type: "Pharmacy", amount: 680, status: "Pending" },
    { id: "T007", date: "2025-10-12", patient: "Carlos Lopez", type: "Consultation", amount: 500, status: "Paid" },
    { id: "T008", date: "2025-10-12", patient: "Sofia Martinez", type: "Pharmacy", amount: 920, status: "Paid" },
  ];

  const revenueData = [
    { month: "Jan", consultation: 67500, pharmacy: 57500 },
    { month: "Feb", consultation: 75000, pharmacy: 70000 },
    { month: "Mar", consultation: 72000, pharmacy: 60000 },
    { month: "Apr", consultation: 82000, pharmacy: 76000 },
    { month: "May", consultation: 77500, pharmacy: 64500 },
    { month: "Jun", consultation: 85000, pharmacy: 80000 },
  ];

  const patientBehaviorAnalysis = [
    { behavior: "Regular Checkup", count: 145, percentage: 41 },
    { behavior: "Medication Refill", count: 98, percentage: 28 },
    { behavior: "Emergency Visit", count: 67, percentage: 19 },
    { behavior: "Follow-up", count: 42, percentage: 12 },
  ];

  const predictiveTrends = [
    { month: "Jul", predicted: 168, actual: 0 },
    { month: "Aug", predicted: 175, actual: 0 },
    { month: "Sep", predicted: 182, actual: 0 },
  ];

  const stats = {
    totalPatients: 350,
    totalAppointments: 420,
    completionRate: 92,
    consultationRevenue: 210000,
    pharmacyRevenue: 408000,
    totalRevenue: 618000,
    averageWaitTime: 15,
  };

  const handleDownloadPDF = () => {
    const printContent = document.getElementById('report-content');
    if (!printContent) return;

    const originalContent = document.body.innerHTML;
    const printArea = printContent.innerHTML;

    document.body.innerHTML = `
      <html>
        <head>
          <title>Clinic Report - ${new Date().toLocaleDateString()}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h1 { color: #14b8a6; border-bottom: 2px solid #14b8a6; padding-bottom: 10px; }
            h2 { color: #475569; margin-top: 20px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            th { background-color: #14b8a6; color: white; }
            tr:nth-child(even) { background-color: #f8fafc; }
            .stat-box { display: inline-block; margin: 10px; padding: 15px; border: 1px solid #ddd; border-radius: 8px; }
            .stat-label { font-size: 12px; color: #64748b; }
            .stat-value { font-size: 24px; font-weight: bold; color: #0f172a; }
            @media print {
              body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
            }
          </style>
        </head>
        <body>
          <h1>📊 Clinic Analytics Report</h1>
          <p>Generated: ${new Date().toLocaleString()}</p>
          <p>Period: ${dateRange}</p>
          ${printArea}
        </body>
      </html>
    `;

    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  const handleExportTransactions = () => {
    const headers = ["Transaction ID", "Date", "Patient", "Type", "Amount", "Status"];
    const csvRows = [
      headers.join(","),
      ...transactionData.map(t => 
        `${t.id},${t.date},${t.patient},${t.type},${t.amount},${t.status}`
      )
    ];
    const csvContent = csvRows.join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `transactions_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleExportMedicines = () => {
    const headers = ["Medicine", "Units Sold", "Revenue", "Trend"];
    const csvRows = [
      headers.join(","),
      ...topSellingMedicines.map(m => 
        `${m.medicine},${m.sold},${m.revenue},${m.trend}`
      )
    ];
    const csvContent = csvRows.join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `medicines_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleExportBehavior = () => {
    const headers = ["Behavior Type", "Count", "Percentage"];
    const csvRows = [
      headers.join(","),
      ...patientBehaviorAnalysis.map(b => 
        `${b.behavior},${b.count},${b.percentage}%`
      )
    ];
    const csvContent = csvRows.join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `patient_behavior_${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-2">
            <FileText className="w-8 h-8 text-teal-600" />
            Reports & Analytics
          </h1>
          <p className="text-slate-600">Comprehensive clinic performance insights</p>
        </div>

        {/* Filters and Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-600" />
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                  <option value="quarter">This Quarter</option>
                  <option value="year">This Year</option>
                </select>
              </div>

              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              >
                <option value="overview">Overview Report</option>
                <option value="appointments">Appointments Report</option>
                <option value="financial">Financial Report</option>
                <option value="pharmacy">Pharmacy Report</option>
                <option value="predictive">Predictive Analytics</option>
              </select>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleDownloadPDF}
                className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>

        {/* Print Content */}
        <div id="report-content">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Patients</p>
                  <p className="text-3xl font-bold text-slate-800">{stats.totalPatients}</p>
                  <p className="text-xs text-green-600 mt-1">+12% from last period</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Appointments</p>
                  <p className="text-3xl font-bold text-slate-800">{stats.totalAppointments}</p>
                  <p className="text-xs text-green-600 mt-1">+8% from last period</p>
                </div>
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-teal-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Completion Rate</p>
                  <p className="text-3xl font-bold text-slate-800">{stats.completionRate}%</p>
                  <p className="text-xs text-green-600 mt-1">+3% from last period</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Consultation Revenue</p>
                  <p className="text-3xl font-bold text-slate-800">₱{(stats.consultationRevenue / 1000).toFixed(0)}K</p>
                  <p className="text-xs text-green-600 mt-1">+10% from last period</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Pharmacy Revenue</p>
                  <p className="text-3xl font-bold text-slate-800">₱{(stats.pharmacyRevenue / 1000).toFixed(0)}K</p>
                  <p className="text-xs text-green-600 mt-1">+18% from last period</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Total Revenue</p>
                  <p className="text-3xl font-bold text-slate-800">₱{(stats.totalRevenue / 1000).toFixed(0)}K</p>
                  <p className="text-xs text-green-600 mt-1">+15% from last period</p>
                </div>
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-pink-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Charts Row 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Appointment Trends */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-800">Appointment Trends</h2>
                <Calendar className="w-5 h-5 text-teal-600" />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={appointmentTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="completed" stroke="#16a34a" strokeWidth={2} />
                  <Line type="monotone" dataKey="cancelled" stroke="#dc2626" strokeWidth={2} />
                  <Line type="monotone" dataKey="pending" stroke="#f59e0b" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue Breakdown */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-800">Revenue Breakdown</h2>
                <DollarSign className="w-5 h-5 text-teal-600" />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number) => `₱${value.toLocaleString()}`}
                  />
                  <Legend />
                  <Bar dataKey="consultation" fill="#14b8a6" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="pharmacy" fill="#f59e0b" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Charts Row 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Patient Demographics */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-800">Patient Demographics</h2>
                <Users className="w-5 h-5 text-teal-600" />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={patientDemographics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="age" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Diagnosis Distribution */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-800">Diagnosis Distribution</h2>
                <Activity className="w-5 h-5 text-teal-600" />
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={diagnosisDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={(entry: any) => `${entry.name}: ${entry.value}%`}
                  >
                    {diagnosisDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Predictive Analytics */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-slate-800">Predictive Analytics</h2>
                <p className="text-sm text-slate-600">Forecasted patient volume for next 3 months</p>
              </div>
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={[...appointmentTrends.slice(-3), ...predictiveTrends]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="#16a34a" strokeWidth={2} name="Actual" />
                <Line type="monotone" dataKey="predicted" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" name="Predicted" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Tables Section */}
          <div className="space-y-6">
            {/* Top Selling Medicines */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-800">Top Selling Medicines</h2>
                <button
                  onClick={handleExportMedicines}
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Medicine</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Units Sold</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Revenue</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {topSellingMedicines.map((med, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-slate-800">{med.medicine}</td>
                        <td className="px-4 py-3 text-center text-sm text-slate-700">{med.sold}</td>
                        <td className="px-4 py-3 text-center text-sm text-slate-700">₱{med.revenue.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                            {med.trend}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-800">Recent Transactions</h2>
                <button
                  onClick={handleExportTransactions}
                  className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" />
                  Export CSV
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Transaction ID</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Patient</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Type</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Amount</th>
                      <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {transactionData.map((transaction) => (
                      <tr key={transaction.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm font-mono text-slate-800">{transaction.id}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{transaction.date}</td>
                        <td className="px-4 py-3 text-sm text-slate-800">{transaction.patient}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            transaction.type === "Consultation" 
                              ? "bg-blue-100 text-blue-700" 
                              : "bg-orange-100 text-orange-700"
                          }`}>
                            {transaction.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-slate-700">₱{transaction.amount.toLocaleString()}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                            transaction.status === "Paid" 
                              ? "bg-green-100 text-green-700" 
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Insights Summary */}
          <div className="mt-6 bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl border border-teal-200 p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal-600" />
              Key Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <p className="text-sm text-slate-600 mb-1"> Revenue Growth</p>
                <p className="text-lg font-semibold text-slate-800">Pharmacy revenue is growing 18% faster than consultations</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <p className="text-sm text-slate-600 mb-1">Top Sold Medicines</p>
                <p className="text-lg font-semibold text-slate-800">Paracetamol leads with 245 units sold (+15%)</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <p className="text-sm text-slate-600 mb-1">Patient Behavior</p>
                <p className="text-lg font-semibold text-slate-800">41% of visits are regular checkups - highest category</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200">
                <p className="text-sm text-slate-600 mb-1">Forecast</p>
                <p className="text-lg font-semibold text-slate-800">Predicted 182 patients next month (+8% growth)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}