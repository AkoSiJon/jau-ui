"use client";
import React, { useState } from "react";
import { Trash2, Edit, UserPlus, Mail, Phone, Plus, Search, X, Stethoscope, Award, Calendar } from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  status: "active" | "inactive";
  photo: string;
  username?: string;
  password?: string;
  experience?: string;
  patients?: string;
}

export default function ModernDoctorCRUD() {
  const [doctors, setDoctors] = useState<Doctor[]>([
    {
      id: "D001",
      name: "Dr. Sarah Cruz",
      specialty: "Cardiologist",
      email: "sarah.cruz@hospital.com",
      phone: "09123456789",
      status: "active",
      photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
      username: "sarah.cruz",
      password: "123456",
      experience: "12 years",
      patients: "2,500+",
    },
    {
      id: "D002",
      name: "Dr. John Narvaez",
      specialty: "Pediatrician",
      email: "john.narvaez@hospital.com",
      phone: "09234567890",
      status: "active",
      photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
      username: "john.narvaez",
      password: "123456",
      experience: "15 years",
      patients: "3,200+",
    },
    {
      id: "D003",
      name: "Dr. Maria Santos",
      specialty: "Dermatologist",
      email: "maria.santos@hospital.com",
      phone: "09345678901",
      status: "active",
      photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400",
      username: "maria.santos",
      password: "123456",
      experience: "10 years",
      patients: "1,800+",
    },
    {
      id: "D004",
      name: "Dr. Robert Lim",
      specialty: "Orthopedist",
      email: "robert.lim@hospital.com",
      phone: "09456789012",
      status: "inactive",
      photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400",
      username: "robert.lim",
      password: "123456",
      experience: "18 years",
      patients: "4,100+",
    },
  ]);

  const [formOpen, setFormOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  const initialFormState: Doctor = {
    id: "",
    name: "",
    specialty: "",
    email: "",
    phone: "",
    status: "active",
    photo: "",
    username: "",
    password: "",
    experience: "",
    patients: "",
  };

  const [formData, setFormData] = useState<Doctor>(initialFormState);
  const [search, setSearch] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setFormData((prev) => ({ ...prev, photo: result }));
        setPhotoPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddOrUpdate = () => {
    if (!formData.name || !formData.specialty || !formData.email || !formData.phone) {
      alert("Please fill in all required fields");
      return;
    }

    if (editingDoctor) {
      setDoctors((prev) =>
        prev.map((d) => (d.id === editingDoctor.id ? { ...formData } : d))
      );
    } else {
      setDoctors((prev) => [
        ...prev,
        {
          ...formData,
          id: `D${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
        },
      ]);
    }
    setFormOpen(false);
    setFormData(initialFormState);
    setEditingDoctor(null);
    setPhotoPreview("");
  };

  const handleEdit = (doctor: Doctor) => {
    setFormData(doctor);
    setEditingDoctor(doctor);
    setPhotoPreview(doctor.photo);
    setFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this doctor?")) {
      setDoctors((prev) => prev.filter((d) => d.id !== id));
    }
  };

  const filteredDoctors = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialty.toLowerCase().includes(search.toLowerCase()) ||
      d.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-teal-50 p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2 flex items-center gap-3">
              <Stethoscope className="text-teal-600" size={36} />
              Doctor Management
            </h1>
            <p className="text-slate-600 text-lg">
              Manage your medical professionals
            </p>
          </div>
          <button
            onClick={() => {
              setFormData(initialFormState);
              setEditingDoctor(null);
              setPhotoPreview("");
              setFormOpen(true);
            }}
            className="flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <Plus size={20} /> Add Doctor
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search by name, specialty, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 text-base border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <p className="text-slate-600 text-sm mb-1">Total Doctors</p>
            <p className="text-2xl font-bold text-slate-800">{doctors.length}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <p className="text-slate-600 text-sm mb-1">Active</p>
            <p className="text-2xl font-bold text-green-600">
              {doctors.filter(d => d.status === "active").length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <p className="text-slate-600 text-sm mb-1">Inactive</p>
            <p className="text-2xl font-bold text-slate-400">
              {doctors.filter(d => d.status === "inactive").length}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <p className="text-slate-600 text-sm mb-1">Specialties</p>
            <p className="text-2xl font-bold text-teal-600">
              {new Set(doctors.map(d => d.specialty)).size}
            </p>
          </div>
        </div>

        {/* Doctor Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="group bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Section */}
              <div className="relative bg-gradient-to-br from-teal-50 to-blue-50 p-6">
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      doctor.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {doctor.status.toUpperCase()}
                  </span>
                </div>
                <div className="relative w-32 h-32 mx-auto">
                  <img
                    src={doctor.photo}
                    alt={doctor.name}
                    className="w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
                  />
                </div>
              </div>

              {/* Info Section */}
              <div className="p-5 space-y-3">
                <div className="text-center">
                  <h2 className="text-lg font-bold text-slate-800 mb-1">
                    {doctor.name}
                  </h2>
                  <p className="text-teal-600 font-medium text-sm flex items-center justify-center gap-1">
                    <Stethoscope size={14} />
                    {doctor.specialty}
                  </p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Mail size={14} className="text-slate-400" />
                    <span className="truncate">{doctor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Phone size={14} className="text-slate-400" />
                    <span>{doctor.phone}</span>
                  </div>
                  {doctor.experience && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Award size={14} className="text-slate-400" />
                      <span>{doctor.experience} experience</span>
                    </div>
                  )}
                  {doctor.patients && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar size={14} className="text-slate-400" />
                      <span>{doctor.patients} patients</span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={() => handleEdit(doctor)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                  >
                    <Edit size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(doctor.id)}
                    className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-medium rounded-lg transition-colors duration-200"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-16">
            <Stethoscope size={64} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-xl font-semibold text-slate-600 mb-2">No doctors found</h3>
            <p className="text-slate-500">Try adjusting your search or add a new doctor</p>
          </div>
        )}
      </div>

      {/* Add/Edit Doctor Modal */}
      {formOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center rounded-t-2xl">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <UserPlus className="text-teal-600" size={24} />
                {editingDoctor ? "Edit Doctor" : "Add New Doctor"}
              </h2>
              <button
                onClick={() => {
                  setFormOpen(false);
                  setEditingDoctor(null);
                  setFormData(initialFormState);
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Dr. John Doe"
                    className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Specialty <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="specialty"
                    value={formData.specialty}
                    onChange={handleChange}
                    placeholder="Cardiologist"
                    className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="doctor@hospital.com"
                    className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="09123456789"
                    className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Experience
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="10 years"
                    className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Total Patients
                  </label>
                  <input
                    type="text"
                    name="patients"
                    value={formData.patients}
                    onChange={handleChange}
                    placeholder="1,500+"
                    className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Photo
                </label>
                <div className="flex items-center gap-4">
                  {photoPreview && (
                    <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-teal-500">
                      <img
                        src={photoPreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-teal-50 file:text-teal-700 hover:file:bg-teal-100"
                    />
                    <p className="text-xs text-slate-500 mt-1">Or enter a URL below</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Photo URL (optional)
                </label>
                <input
                  type="text"
                  name="photo"
                  value={formData.photo}
                  onChange={(e) => {
                    handleChange(e);
                    setPhotoPreview(e.target.value);
                  }}
                  placeholder="https://example.com/photo.jpg"
                  className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="john.doe"
                    className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 text-base border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-end gap-3 rounded-b-2xl">
              <button
                onClick={() => {
                  setFormOpen(false);
                  setEditingDoctor(null);
                  setFormData(initialFormState);
                  setPhotoPreview("");
                }}
                className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAddOrUpdate}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-colors duration-200 shadow-sm"
              >
                {editingDoctor ? "Update Doctor" : "Add Doctor"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}