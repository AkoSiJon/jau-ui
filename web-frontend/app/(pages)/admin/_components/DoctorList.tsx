"use client";

import { Users, Mail, Phone, Activity, ChevronRight } from "lucide-react";

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  email: string;
  phone: string;
  patients: number;
  status: "available" | "busy";
}

const doctors: Doctor[] = [
  {
    id: "D001",
    name: "Dr. Juan Dela Cruz",
    specialty: "Cardiology",
    image: "/assets/doctor-male.webp",
    email: "juan@example.com",
    phone: "+63 912 345 6789",
    patients: 45,
    status: "available",
  },
  {
    id: "D002",
    name: "Dr. Maria Santos",
    specialty: "Pediatrics",
    image: "/assets/doctor-female.webp",
    email: "maria@example.com",
    phone: "+63 923 456 7890",
    patients: 38,
    status: "busy",
  },
  {
    id: "D003",
    name: "Dr. Jose Ramos",
    specialty: "Dermatology",
    image: "/assets/doctor-male.webp",
    email: "jose@example.com",
    phone: "+63 934 567 8901",
    patients: 32,
    status: "available",
  },
];

export default function DoctorList() {
  const handleViewDoctor = (doctorId: string) => {
    alert(`Viewing details for doctor: ${doctorId}`);
    // Add your navigation logic here
    // e.g., router.push(`/admin/doctors/${doctorId}`)
  };

  const handleContactDoctor = (doctor: Doctor) => {
    alert(`Contacting ${doctor.name}\nEmail: ${doctor.email}\nPhone: ${doctor.phone}`);
    // Add your contact logic here
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Users className="w-6 h-6 text-teal-600" />
          <h2 className="text-2xl font-bold text-slate-800">Available Doctors</h2>
        </div>
        <span className="text-sm text-slate-500">{doctors.length} active</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="relative bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-5 border-2 border-slate-200 hover:border-teal-400 transition-all duration-200 hover:shadow-lg group"
          >
            {/* Status Badge */}
            <div className="absolute top-3 right-3">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  doc.status === "available"
                    ? "bg-green-100 text-green-700 border border-green-300"
                    : "bg-orange-100 text-orange-700 border border-orange-300"
                }`}
              >
                {doc.status === "available" ? "● Available" : "● Busy"}
              </span>
            </div>

            <div className="flex items-start gap-4 mb-4">
              <div className="relative">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 bg-teal-500 rounded-full p-1">
                  <Activity className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-800 mb-1">{doc.name}</h3>
                <p className="text-sm text-teal-600 font-medium mb-1">{doc.specialty}</p>
                <p className="text-xs text-slate-500">{doc.id}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="truncate">{doc.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{doc.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Users className="w-4 h-4 text-slate-400" />
                <span className="font-medium">{doc.patients} patients</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}