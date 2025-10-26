"use client";

import { useState } from "react";
import { 
  Calendar, 
  Check, 
  XCircle, 
  Clock, 
  Search, 
  Filter,
  User,
  Stethoscope,
  Eye,
  Download,
  TrendingUp,
  X
} from "lucide-react";

interface Appointment {
  id: string;
  patientName: string;
  patientId: string;
  doctorName: string;
  date: string;
  time: string;
  status: "completed" | "cancelled" | "pending";
  type: string;
}

export default function AdminAppointmentsPage() {
  const [search, setSearch] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState<Appointment["status"] | "all">("all");
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  const appointments: Appointment[] = [
    {
      id: "A001",
      patientName: "Juan Dela Cruz",
      patientId: "P001",
      doctorName: "Dr. Santos",
      date: "2025-08-25",
      time: "09:00 AM",
      status: "completed",
      type: "General Checkup",
    },
    {
      id: "A002",
      patientName: "Maria Reyes",
      patientId: "P002",
      doctorName: "Dr. Ramos",
      date: "2025-08-25",
      time: "10:00 AM",
      status: "pending",
      type: "Follow-up",
    },
    {
      id: "A003",
      patientName: "Jose Ramos",
      patientId: "P003",
      doctorName: "Dr. Santos",
      date: "2025-08-26",
      time: "11:00 AM",
      status: "cancelled",
      type: "Consultation",
    },
    {
      id: "A004",
      patientName: "Ana Cruz",
      patientId: "P004",
      doctorName: "Dr. Reyes",
      date: "2025-08-26",
      time: "01:00 PM",
      status: "completed",
      type: "Lab Results",
    },
    {
      id: "A005",
      patientName: "Pedro Santos",
      patientId: "P005",
      doctorName: "Dr. Ramos",
      date: "2025-08-27",
      time: "02:00 PM",
      status: "pending",
      type: "General Checkup",
    },
  ];

  const filtered = appointments.filter((a) => {
    const matchesSearch =
      a.patientName.toLowerCase().includes(search.toLowerCase()) ||
      a.patientId.toLowerCase().includes(search.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(search.toLowerCase());
    const matchesDate = filterDate ? a.date === filterDate : true;
    const matchesStatus = filterStatus === "all" ? true : a.status === filterStatus;
    return matchesSearch && matchesDate && matchesStatus;
  });

  const stats = {
    total: appointments.length,
    completed: appointments.filter(a => a.status === "completed").length,
    pending: appointments.filter(a => a.status === "pending").length,
    cancelled: appointments.filter(a => a.status === "cancelled").length,
  };

  const handleExport = () => {
    // Convert filtered appointments to CSV
    const headers = ["ID", "Patient Name", "Patient ID", "Doctor", "Type", "Date", "Time", "Status"];
    const csvData = filtered.map(a => [
      a.id,
      a.patientName,
      a.patientId,
      a.doctorName,
      a.type,
      a.date,
      a.time,
      a.status
    ]);

    // Create CSV string
    const csvContent = [
      headers.join(","),
      ...csvData.map(row => row.join(","))
    ].join("\n");

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    
    link.setAttribute("href", url);
    link.setAttribute("download", `appointments_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: Appointment["status"]) => {
    const configs = {
      completed: {
        bg: "bg-green-100 text-green-700 border-green-200",
        icon: <Check className="w-3 h-3" />,
      },
      pending: {
        bg: "bg-yellow-100 text-yellow-700 border-yellow-200",
        icon: <Clock className="w-3 h-3" />,
      },
      cancelled: {
        bg: "bg-red-100 text-red-700 border-red-200",
        icon: <XCircle className="w-3 h-3" />,
      },
    };

    const config = configs[status];
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${config.bg}`}>
        {config.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-2">
            <Calendar className="w-8 h-8 text-teal-600" />
            Appointments Management
          </h1>
          <p className="text-slate-600">View and manage all clinic appointments</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total</p>
                <p className="text-3xl font-bold text-slate-800">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Check className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Cancelled</p>
                <p className="text-3xl font-bold text-red-600">{stats.cancelled}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by patient, doctor, or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-slate-600" />
              <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-slate-600" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as Appointment["status"] | "all")}
                className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            <button 
              onClick={handleExport}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center gap-2 font-medium"
            >
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {filtered.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Patient</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Doctor</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Date & Time</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Status</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filtered.map((appointment) => (
                    <tr key={appointment.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm font-semibold text-slate-800">
                          {appointment.id}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <User className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-800">{appointment.patientName}</p>
                            <p className="text-sm text-slate-500">{appointment.patientId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Stethoscope className="w-4 h-4 text-teal-600" />
                          <span className="text-slate-800">{appointment.doctorName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {appointment.type}
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-slate-800">
                            {new Date(appointment.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                          <p className="text-sm text-slate-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {appointment.time}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {getStatusBadge(appointment.status)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button 
                          onClick={() => setSelectedAppointment(appointment)}
                          className="p-2 hover:bg-teal-50 rounded-lg transition-colors group"
                          title="View Details"
                        >
                          <Eye className="w-5 h-5 text-slate-600 group-hover:text-teal-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">No appointments found</h3>
              <p className="text-slate-500 text-sm">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>

        {/* Results Count */}
        {filtered.length > 0 && (
          <div className="mt-4 text-center text-sm text-slate-600">
            Showing {filtered.length} of {appointments.length} appointments
          </div>
        )}
      </div>

      {/* Appointment Details Modal */}
      {selectedAppointment && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-teal-600 to-teal-700 text-white p-6 rounded-t-2xl">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Appointment Details</h3>
                  <p className="text-teal-100 text-sm">ID: {selectedAppointment.id}</p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Status Badge */}
              <div className="flex justify-center">
                {getStatusBadge(selectedAppointment.status)}
              </div>

              {/* Patient Information */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-5 h-5 text-blue-600" />
                  <h4 className="text-lg font-bold text-slate-800">Patient Information</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Name</p>
                    <p className="font-semibold text-slate-800">{selectedAppointment.patientName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Patient ID</p>
                    <p className="font-semibold text-slate-800 font-mono">{selectedAppointment.patientId}</p>
                  </div>
                </div>
              </div>

              {/* Doctor Information */}
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Stethoscope className="w-5 h-5 text-teal-600" />
                  <h4 className="text-lg font-bold text-slate-800">Doctor Information</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Doctor Name</p>
                    <p className="font-semibold text-slate-800">{selectedAppointment.doctorName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Appointment Type</p>
                    <p className="font-semibold text-slate-800">{selectedAppointment.type}</p>
                  </div>
                </div>
              </div>

              {/* Schedule Information */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-slate-600" />
                  <h4 className="text-lg font-bold text-slate-800">Schedule</h4>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Date</p>
                    <p className="font-semibold text-slate-800">
                      {new Date(selectedAppointment.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Time</p>
                    <p className="font-semibold text-slate-800 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-teal-600" />
                      {selectedAppointment.time}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-slate-200">
                <button
                  onClick={() => setSelectedAppointment(null)}
                  className="flex-1 px-4 py-3 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors font-medium"
                >
                  Close
                </button>
                
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}