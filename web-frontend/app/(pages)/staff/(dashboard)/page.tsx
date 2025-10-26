"use client";

import { useState } from "react";
import {
  CheckCircle,
  XCircle,
  Users,
  Activity,
  Pill,
  UserCircle,
  Calendar,
  Weight,
  Ruler,
  Heart,
  Wind,
  Droplets,
  X,
  Save,
  AlertTriangle,
  TrendingUp,
  UserCheck,
} from "lucide-react";

interface Patient {
  id: string;
  name: string;
  vitals: {
    weight?: string;
    height?: string;
    bp?: string;
    pr?: string;
    o2?: string;
  };
  vitalsTaken: boolean;
}

interface DoctorCall {
  doctor: string;
  patientNo: string;
  name: string;
  room: string;
}

interface InventoryItem {
  id: number;
  name: string;
  stock: number;
  status: "Low Stock" | "Out of Stock" | "Available";
  category: string;
}

export default function StaffDashboard() {
  const stats = {
    completed: 45,
    cancelled: 12,
    vitalsQueue: 8,
    totalPatients: 65,
  };

  const [vitalsQueue, setVitalsQueue] = useState<Patient[]>([
    { id: "P001", name: "Maria Lopez", vitalsTaken: false, vitals: {} },
    { id: "P002", name: "Juan Dela Cruz", vitalsTaken: false, vitals: {} },
    { id: "P003", name: "Ana Santos", vitalsTaken: false, vitals: {} },
    { id: "P004", name: "Pedro Reyes", vitalsTaken: false, vitals: {} },
  ]);

  const doctorQueue: DoctorCall[] = [
    { doctor: "Dr. John Smith", patientNo: "001", name: "Maria Lopez", room: "Room 1" },
    { doctor: "Dr. Anna Cruz", patientNo: "002", name: "Juan Dela Cruz", room: "Room 2" },
    { doctor: "Dr. Sarah Lee", patientNo: "003", name: "Ana Santos", room: "Room 3" },
  ];

  const inventory: InventoryItem[] = [
    { id: 1, name: "Paracetamol", stock: 5, status: "Low Stock", category: "Pain Relief" },
    { id: 2, name: "Amoxicillin", stock: 0, status: "Out of Stock", category: "Antibiotic" },
    { id: 3, name: "Metformin", stock: 3, status: "Low Stock", category: "Diabetes" },
    { id: 4, name: "Aspirin", stock: 0, status: "Out of Stock", category: "Cardiovascular" },
    { id: 5, name: "Cough Syrup", stock: 7, status: "Low Stock", category: "Respiratory" },
    { id: 6, name: "Ibuprofen", stock: 15, status: "Available", category: "Pain Relief" },
  ];

  const [activePatient, setActivePatient] = useState<Patient | null>(null);

  const openVitalsForm = (patient: Patient) => {
    setActivePatient(patient);
  };

  const handleVitalsSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (!activePatient) return;

    const updatedVitals = {
      weight: formData.get("weight") as string,
      height: formData.get("height") as string,
      bp: formData.get("bp") as string,
      pr: formData.get("pr") as string,
      o2: formData.get("o2") as string,
    };

    setVitalsQueue((prev) =>
      prev.map((p) =>
        p.id === activePatient.id
          ? { ...p, vitals: updatedVitals, vitalsTaken: true }
          : p
      )
    );
    setActivePatient(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Out of Stock":
        return "bg-red-100 text-red-700 border-red-200";
      case "Low Stock":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Available":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Staff Dashboard</h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Patients</p>
                <p className="text-3xl font-bold text-slate-800">{stats.totalPatients}</p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +12% from last week
                </p>
              </div>
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-7 h-7 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Today's appointments
                </p>
              </div>
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-7 h-7 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Cancelled</p>
                <p className="text-3xl font-bold text-red-600">{stats.cancelled}</p>
                <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                  <XCircle className="w-3 h-3" />
                  Requires follow-up
                </p>
              </div>
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center">
                <XCircle className="w-7 h-7 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Vitals Queue</p>
                <p className="text-3xl font-bold text-teal-600">
                  {vitalsQueue.filter((p) => !p.vitalsTaken).length}
                </p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  Pending recordings
                </p>
              </div>
              <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center">
                <Activity className="w-7 h-7 text-teal-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Vitals Queue */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-1">Vitals Queue</h2>
                  <p className="text-sm text-slate-600">
                    {vitalsQueue.filter(p => !p.vitalsTaken).length} patients waiting
                  </p>
                </div>
                <Activity className="w-6 h-6 text-teal-600" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Patient</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Status</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {vitalsQueue
                    .sort((a, b) => (a.vitalsTaken === b.vitalsTaken ? 0 : a.vitalsTaken ? 1 : -1))
                    .map((patient) => (
                      <tr key={patient.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                              <UserCircle className="w-6 h-6 text-teal-600" />
                            </div>
                            <div>
                              <p className="font-medium text-slate-800">{patient.name}</p>
                              <p className="text-sm text-slate-500">{patient.id}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {patient.vitalsTaken ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-200">
                              <CheckCircle className="w-3 h-3" />
                              Completed
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 border border-yellow-200">
                              <AlertTriangle className="w-3 h-3" />
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {!patient.vitalsTaken && (
                            <button
                              className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium"
                              onClick={() => openVitalsForm(patient)}
                            >
                              <Activity className="w-4 h-4" />
                              Record
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Doctor Queue */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-800 mb-1">Doctor Queue</h2>
                <p className="text-sm text-slate-600">{doctorQueue.length} active calls</p>
              </div>
              <UserCheck className="w-6 h-6 text-teal-600" />
            </div>

            <div className="space-y-3">
              {doctorQueue.map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-lg p-4 border border-teal-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-slate-800 text-sm">{item.doctor}</p>
                      <p className="text-xs text-slate-500">{item.room}</p>
                    </div>
                    <span className="px-2 py-1 bg-teal-600 text-white rounded-full text-xs font-medium">
                      Now
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-teal-200">
                    <Calendar className="w-4 h-4 text-teal-600" />
                    <p className="text-sm text-slate-700">
                      <span className="font-semibold">{item.patientNo}</span> - {item.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Inventory */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-800 mb-1">Inventory Status</h2>
                <p className="text-sm text-slate-600">
                  {inventory.filter(i => i.status === "Out of Stock").length} items out of stock
                </p>
              </div>
              <Pill className="w-6 h-6 text-teal-600" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Medicine</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Category</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Stock</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {inventory
                  .sort((a, b) => {
                    const order = { "Out of Stock": 0, "Low Stock": 1, Available: 2 };
                    return order[a.status] - order[b.status];
                  })
                  .map((med) => (
                    <tr key={med.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            med.status === "Out of Stock" ? "bg-red-100" :
                            med.status === "Low Stock" ? "bg-yellow-100" : "bg-green-100"
                          }`}>
                            <Pill className={`w-5 h-5 ${
                              med.status === "Out of Stock" ? "text-red-600" :
                              med.status === "Low Stock" ? "text-yellow-600" : "text-green-600"
                            }`} />
                          </div>
                          <p className="font-medium text-slate-800">{med.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600 text-sm">{med.category}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="font-semibold text-slate-800">{med.stock}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(med.status)}`}>
                          {med.status}
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Vitals Modal */}
      {activePatient && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white p-6 rounded-t-2xl relative">
              <button
                onClick={() => setActivePatient(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Record Vitals</h2>
                  <p className="text-teal-100 text-sm">{activePatient.name}</p>
                </div>
              </div>
            </div>

            <form className="p-6 space-y-4" onSubmit={handleVitalsSubmit}>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Weight className="w-4 h-4 text-teal-600" />
                  Weight (kg)
                </label>
                <input
                  type="text"
                  name="weight"
                  placeholder="e.g. 70"
                  className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Ruler className="w-4 h-4 text-teal-600" />
                  Height (cm)
                </label>
                <input
                  type="text"
                  name="height"
                  placeholder="e.g. 175"
                  className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Heart className="w-4 h-4 text-teal-600" />
                  Blood Pressure
                </label>
                <input
                  type="text"
                  name="bp"
                  placeholder="e.g. 120/80"
                  className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Heart className="w-4 h-4 text-teal-600" />
                  Pulse Rate (bpm)
                </label>
                <input
                  type="text"
                  name="pr"
                  placeholder="e.g. 72"
                  className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                  <Droplets className="w-4 h-4 text-teal-600" />
                  O₂ Saturation (%)
                </label>
                <input
                  type="text"
                  name="o2"
                  placeholder="e.g. 98"
                  className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  className="flex-1 px-4 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                  onClick={() => setActivePatient(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save & Mark Done
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}