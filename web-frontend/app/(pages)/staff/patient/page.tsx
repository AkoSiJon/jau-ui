"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { 
  User, 
  Info, 
  Edit, 
  Trash2, 
  UserPlus, 
  Search,
  UserCheck,
  UserX,
  X,
  Save,
  Filter
} from "lucide-react";

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  status: "active" | "inactive";
  image: string;
}

export default function AdminPatientListPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");

  const [patients, setPatients] = useState<Patient[]>([
    {
      id: "P001",
      name: "Juan Dela Cruz",
      age: 25,
      gender: "Male",
      status: "active",
      image: "/assets/patient.jpg",
    },
    {
      id: "P002",
      name: "Maria Santos",
      age: 30,
      gender: "Female",
      status: "active",
      image: "/assets/patient.jpg",
    },
    {
      id: "P003",
      name: "Jose Ramos",
      age: 28,
      gender: "Male",
      status: "inactive",
      image: "/assets/patient.jpg",
    },
    {
      id: "P004",
      name: "Ana Reyes",
      age: 27,
      gender: "Female",
      status: "active",
      image: "/assets/patient.jpg",
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);

  const filtered = patients.filter((p) => {
    const matchesSearch = 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = filterStatus === "all" || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: patients.length,
    active: patients.filter(p => p.status === "active").length,
    inactive: patients.filter(p => p.status === "inactive").length,
  };

  const getStatusBadge = (status: Patient["status"]) => {
    const config = status === "active" 
      ? { bg: "bg-green-100 text-green-700 border-green-200", icon: <UserCheck className="w-3 h-3" /> }
      : { bg: "bg-gray-100 text-gray-700 border-gray-200", icon: <UserX className="w-3 h-3" /> };
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${config.bg}`}>
        {config.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const openModal = (patient?: Patient) => {
    setEditingPatient(patient || null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingPatient(null);
    setIsModalOpen(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newPatient: Patient = {
      id: editingPatient ? editingPatient.id : `P${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`,
      name: formData.get("name") as string,
      age: Number(formData.get("age")),
      gender: formData.get("gender") as string,
      status: formData.get("status") as "active" | "inactive",
      image: formData.get("image") as string,
    };

    if (editingPatient) {
      setPatients(patients.map((p) => (p.id === editingPatient.id ? newPatient : p)));
    } else {
      setPatients([...patients, newPatient]);
    }

    closeModal();
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this patient?")) {
      setPatients(patients.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
                <User className="w-8 h-8 text-teal-600" />
                Patient Management
              </h1>
              <p className="text-slate-600 mt-1">Manage and view all patient records</p>
            </div>
            <button
              onClick={() => openModal()}
              className="flex items-center gap-2 bg-teal-600 text-white px-5 py-3 font-semibold rounded-xl hover:bg-teal-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <UserPlus size={20} />
              Add Patient
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Total Patients</p>
                <p className="text-3xl font-bold text-slate-800">{stats.total}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <User className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Active</p>
                <p className="text-3xl font-bold text-green-600">{stats.active}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Inactive</p>
                <p className="text-3xl font-bold text-gray-600">{stats.inactive}</p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <UserX className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-slate-600" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as "all" | "active" | "inactive")}
                className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Patients Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {filtered.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Patient</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">ID</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Age</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Gender</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Status</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filtered.map((patient) => (
                    <tr key={patient.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Image
                            src={patient.image}
                            alt={patient.name}
                            width={40}
                            height={40}
                            className="rounded-full object-cover border-2 border-slate-200"
                          />
                          <span className="font-medium text-slate-800">{patient.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-mono text-sm text-slate-600">{patient.id}</span>
                      </td>
                      <td className="px-6 py-4 text-center text-slate-700">{patient.age}</td>
                      <td className="px-6 py-4 text-center text-slate-700">{patient.gender}</td>
                      <td className="px-6 py-4 text-center">
                        {getStatusBadge(patient.status)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <Link
                            href={`/staff/patient/${patient.id}`}
                            className="p-2 hover:bg-teal-50 rounded-lg transition-colors group"
                            title="View Details"
                          >
                            <Info className="w-5 h-5 text-slate-600 group-hover:text-teal-600" />
                          </Link>
                          <button
                            onClick={() => openModal(patient)}
                            className="p-2 hover:bg-yellow-50 rounded-lg transition-colors group"
                            title="Edit Patient"
                          >
                            <Edit className="w-5 h-5 text-slate-600 group-hover:text-yellow-600" />
                          </button>
                          <button
                            onClick={() => handleDelete(patient.id)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                            title="Delete Patient"
                          >
                            <Trash2 className="w-5 h-5 text-slate-600 group-hover:text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">No patients found</h3>
              <p className="text-slate-500 text-sm">Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* Results Count */}
        {filtered.length > 0 && (
          <div className="mt-4 text-center text-sm text-slate-600">
            Showing {filtered.length} of {patients.length} patients
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white p-6 rounded-t-2xl relative">
              <button
                onClick={closeModal}
                className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  {editingPatient ? <Edit className="w-6 h-6" /> : <UserPlus className="w-6 h-6" />}
                </div>
                <div>
                  <h2 className="text-2xl font-bold">
                    {editingPatient ? "Edit Patient" : "Add Patient"}
                  </h2>
                  <p className="text-teal-100 text-sm">
                    {editingPatient ? "Update patient information" : "Add new patient to system"}
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={editingPatient?.name}
                  className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Age</label>
                  <input
                    type="number"
                    name="age"
                    defaultValue={editingPatient?.age}
                    className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
                  <select
                    name="gender"
                    defaultValue={editingPatient?.gender || "Male"}
                    className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Status</label>
                <select
                  name="status"
                  defaultValue={editingPatient?.status || "active"}
                  className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Image URL</label>
                <input
                  type="text"
                  name="image"
                  defaultValue={editingPatient?.image || "/assets/patient.jpg"}
                  className="w-full border border-slate-200 px-4 py-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-4 py-3 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {editingPatient ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}