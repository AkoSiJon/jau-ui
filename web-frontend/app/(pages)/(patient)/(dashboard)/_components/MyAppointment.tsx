import React from "react";
import { Calendar, Clock } from "lucide-react";
import Image from "next/image";

const MyAppointment = () => {
  const appointment = {
    id: "APT-001",
    doctor: "Dr. Sarah Cruz",
    specialty: "General Medicine",
    date: "August 29, 2025",
    time: "10:00 AM",
    reason: "General Checkup",
    image: "/assets/appointment.jpg",
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-2xl font-bold text-teal-600 flex items-center gap-2">
          <Calendar className="w-6 h-6" />
          My Next Appointment
        </h2>
      </div>
      
      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="relative w-full md:w-48 h-48 flex-shrink-0 rounded-xl overflow-hidden">
            <Image
              src={appointment.image}
              alt={appointment.doctor}
              width={192}
              height={192}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 right-3 bg-teal-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Upcoming
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-slate-800">{appointment.doctor}</h3>
              <p className="text-sm text-slate-500">{appointment.specialty}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                  <Calendar size={20} className="text-teal-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Date</p>
                  <p className="font-medium">{appointment.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Clock size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Time</p>
                  <p className="font-medium">{appointment.time}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-sm text-slate-600">
                  <span className="font-semibold">Reason:</span> {appointment.reason}
                </p>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              {/* <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium">
                View Details
              </button>
              <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium">
                Reschedule
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAppointment;