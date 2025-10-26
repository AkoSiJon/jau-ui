"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { 
  User, 
  Calendar, 
  FileText, 
  ArrowLeft, 
  Heart, 
  Activity, 
  Wind, 
  Droplets,
  TrendingUp,
  Phone,
  Mail,
  MapPin
} from "lucide-react";
import Link from "next/link";

interface Visit {
  date: string;
  weight: number;
  height: number;
  bp: string;
  pr: number;
  rr: number;
  o2: number;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
}

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  status: "active" | "inactive";
  image: string;
  familyHistory: string;
  pastMedicalHistory: string;
  pastSurgicalHistory: string;
  visits: Visit[];
  email?: string;
  phone?: string;
  address?: string;
}

export default function PatientDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;
  const [patient, setPatient] = useState<Patient | null>(null);

  useEffect(() => {
    const fakePatient: Patient = {
      id,
      name: "Juan Dela Cruz",
      age: 25,
      gender: "Male",
      status: "active",
      image: "/assets/patient.jpg",
      email: "juan.delacruz@email.com",
      phone: "+63 912 345 6789",
      address: "Manila, Philippines",
      familyHistory: "Diabetes",
      pastMedicalHistory: "Asthma",
      pastSurgicalHistory: "Appendectomy",
      visits: [
        {
          date: "2025-08-25",
          weight: 70,
          height: 175,
          bp: "120/80",
          pr: 72,
          rr: 18,
          o2: 98,
          subjective: "Headache and mild fever",
          objective: "Temp 37.5°C, alert",
          assessment: "Viral infection",
          plan: "Rest, hydration, paracetamol",
        },
        {
          date: "2025-07-10",
          weight: 69,
          height: 175,
          bp: "118/78",
          pr: 70,
          rr: 18,
          o2: 99,
          subjective: "Routine check-up",
          objective: "Normal vitals",
          assessment: "Healthy",
          plan: "Continue current lifestyle",
        },
      ],
    };

    setPatient(fakePatient);
  }, [id]);

  if (!patient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading patient details...</p>
        </div>
      </div>
    );
  }

  const latestVisit = patient.visits[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          href="/admin/patient"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-teal-600 transition-colors mb-6 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Patient List
        </Link>

        {/* Header Card */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Photo */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-teal-100 flex items-center justify-center shadow-md">
                {patient.image ? (
                  <img src={patient.image} alt={patient.name} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-16 h-16 text-teal-600" />
                )}
              </div>
            </div>

            {/* Patient Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-800 mb-1">{patient.name}</h1>
                  <p className="text-slate-600 font-mono text-sm">ID: {patient.id}</p>
                </div>
                <span 
                  className={`px-4 py-2 rounded-full text-sm font-medium border ${
                    patient.status === "active"
                      ? "bg-green-100 text-green-700 border-green-200"
                      : "bg-gray-100 text-gray-700 border-gray-200"
                  }`}
                >
                  {patient.status === "active" ? "● Active" : "● Inactive"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Age</p>
                    <p className="font-semibold text-slate-800">{patient.age} years</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Gender</p>
                    <p className="font-semibold text-slate-800">{patient.gender}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Activity className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Total Visits</p>
                    <p className="font-semibold text-slate-800">{patient.visits.length}</p>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="mt-4 pt-4 border-t border-slate-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  {patient.email && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Mail className="w-4 h-4 text-slate-400" />
                      <span>{patient.email}</span>
                    </div>
                  )}
                  {patient.phone && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span>{patient.phone}</span>
                    </div>
                  )}
                  {patient.address && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <span>{patient.address}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Vitals */}
        {latestVisit && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <Heart className="w-4 h-4 text-red-600" />
                </div>
                <p className="text-sm text-slate-600">Blood Pressure</p>
              </div>
              <p className="text-2xl font-bold text-slate-800">{latestVisit.bp}</p>
              <p className="text-xs text-slate-500 mt-1">mmHg</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-pink-100 rounded-lg flex items-center justify-center">
                  <Activity className="w-4 h-4 text-pink-600" />
                </div>
                <p className="text-sm text-slate-600">Pulse Rate</p>
              </div>
              <p className="text-2xl font-bold text-slate-800">{latestVisit.pr}</p>
              <p className="text-xs text-slate-500 mt-1">bpm</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Wind className="w-4 h-4 text-blue-600" />
                </div>
                <p className="text-sm text-slate-600">Respiratory</p>
              </div>
              <p className="text-2xl font-bold text-slate-800">{latestVisit.rr}</p>
              <p className="text-xs text-slate-500 mt-1">breaths/min</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <Droplets className="w-4 h-4 text-cyan-600" />
                </div>
                <p className="text-sm text-slate-600">O2 Saturation</p>
              </div>
              <p className="text-2xl font-bold text-slate-800">{latestVisit.o2}%</p>
              <p className="text-xs text-slate-500 mt-1">SpO2</p>
            </div>
          </div>
        )}

        {/* Medical History */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-teal-600" />
              <h3 className="font-semibold text-slate-800">Family History</h3>
            </div>
            <p className="text-slate-600">{patient.familyHistory}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-teal-600" />
              <h3 className="font-semibold text-slate-800">Past Medical History</h3>
            </div>
            <p className="text-slate-600">{patient.pastMedicalHistory}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-5 h-5 text-teal-600" />
              <h3 className="font-semibold text-slate-800">Past Surgical History</h3>
            </div>
            <p className="text-slate-600">{patient.pastSurgicalHistory}</p>
          </div>
        </div>

        {/* Visit Records */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-teal-600" />
              <h2 className="text-2xl font-bold text-slate-800">Visit History</h2>
            </div>
          </div>

          {patient.visits.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Weight</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Height</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">BP</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">PR</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">RR</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">O2 Sat</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Subjective</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Objective</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Assessment</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {patient.visits.map((visit, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-sm text-slate-800">
                        {new Date(visit.date).toLocaleDateString("en-US", { 
                          day: "numeric", 
                          month: "short", 
                          year: "numeric" 
                        })}
                      </td>
                      <td className="px-4 py-3 text-center text-sm text-slate-700">{visit.weight} kg</td>
                      <td className="px-4 py-3 text-center text-sm text-slate-700">{visit.height} cm</td>
                      <td className="px-4 py-3 text-center text-sm text-slate-700">{visit.bp}</td>
                      <td className="px-4 py-3 text-center text-sm text-slate-700">{visit.pr}</td>
                      <td className="px-4 py-3 text-center text-sm text-slate-700">{visit.rr}</td>
                      <td className="px-4 py-3 text-center text-sm text-slate-700">{visit.o2}%</td>
                      <td className="px-4 py-3 text-sm text-slate-700 max-w-xs">{visit.subjective}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 max-w-xs">{visit.objective}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 max-w-xs">{visit.assessment}</td>
                      <td className="px-4 py-3 text-sm text-slate-700 max-w-xs">{visit.plan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-10 h-10 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">No visit records</h3>
              <p className="text-slate-500 text-sm">This patient hasn't had any visits yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}