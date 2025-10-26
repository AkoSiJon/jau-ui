"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Star, Calendar, Award, Clock } from "lucide-react";
import BookAppointmentModal from "./_components/BookAppointmentModal";

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Cruz",
    specialty: "Cardiologist",
    image: "/assets/doctor-female.webp",
    rating: 4.8,
    experience: "12 years",
    patients: "2,500+",
    availability: "Mon - Fri",
  },
  {
    id: 2,
    name: "Dr. John Narvaez",
    specialty: "Pediatrician",
    image: "/assets/doctor-male.webp",
    rating: 4.9,
    experience: "15 years",
    patients: "3,200+",
    availability: "Mon - Sat",
  },
  {
    id: 3,
    name: "Dr. Maria Santos",
    specialty: "Dermatologist",
    image: "/assets/doctor-female.webp",
    rating: 4.7,
    experience: "10 years",
    patients: "1,800+",
    availability: "Tue - Sat",
  },
  {
    id: 4,
    name: "Dr. Robert Lim",
    specialty: "Orthopedist",
    image: "/assets/doctor-male.webp",
    rating: 4.9,
    experience: "18 years",
    patients: "4,100+",
    availability: "Mon - Fri",
  },
];

const DoctorPage = () => {
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleBook = (name: string) => {
    setSelectedDoctor(name);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 lg:p-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
            Meet Our Doctors
          </h1>
          <p className="text-slate-600 text-lg">
            Choose from our experienced medical professionals
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {doctors.map((doc) => (
            <div
              key={doc.id}
              className="group bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Section */}
              <div className="relative bg-gradient-to-br from-teal-50 to-blue-50 p-6">
                <div className="relative w-40 h-40 mx-auto">
                  <Image
                    src={doc.image}
                    alt={doc.name}
                    width={160}
                    height={160}
                    className="rounded-full object-cover border-4 border-white shadow-lg"
                  />
                </div>
              </div>

              {/* Info Section */}
              <div className="p-6 space-y-4">
                {/* Name & Specialty */}
                <div className="text-center">
                  <h2 className="text-xl font-bold text-slate-800 mb-1">
                    {doc.name}
                  </h2>
                  <p className="text-teal-600 font-medium text-sm">
                    {doc.specialty}
                  </p>
                </div>

                {/* Book Button */}
                <button
                  onClick={() => handleBook(doc.name)}
                  className="w-full mt-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-xl transition-colors duration-200 shadow-sm hover:shadow-md"
                >
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedDoctor && (
          <BookAppointmentModal
            doctorName={selectedDoctor}
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default DoctorPage;