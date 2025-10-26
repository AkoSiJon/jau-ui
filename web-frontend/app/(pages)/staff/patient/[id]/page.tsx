"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { 
  User, 
  Calendar, 
  FileText, 
  ArrowLeft,
  Activity,
  Heart,
  Wind,
  Droplets,
  Weight,
  Ruler,
  UserCheck,
  UserX,
  Eye,
  X
} from "lucide-react";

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
}

export default function PatientDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;

  const [patient, setPatient] = useState<Patient | null>(null);
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);

  useEffect(() => {
    const fakePatient: Patient = {
      id,
      name: "Juan Dela Cruz",
      age: 25,
      gender: "Male",
      status: "active",
      image: "/assets/patient.jpg",
      familyHistory: "Diabetes, Hypertension",
      pastMedicalHistory: "Asthma since childhood",
      pastSurgicalHistory: "Appendectomy (2018)",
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
        {
          date: "2025-06-15",
          weight: 68,
          height: 175,
          bp: "122/82",
          pr: 74,
          rr: 19,
          o2: 98,
          subjective: "Follow-up visit",
          objective: "All vitals normal",
          assessment: "Improving condition",
          plan: "Continue medication",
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

  const getStatusBadge = (status: Patient["status"]) => {
    const config = status === "active" 
      ? { bg: "bg-green-100 text-green-700 border-green-200", icon: <UserCheck className="w-4 h-4" /> }
      : { bg: "bg-gray-100 text-gray-700 border-gray-200", icon: <UserX className="w-4 h-4" /> };
    
    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${config.bg}`}>
        {config.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-600 hover:text-teal-600 transition-colors mb-6 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Patient List
        </button>

        {/* Patient Header Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="relative">
              <Image
                src={patient.image}
                alt={patient.name}
                width={120}
                height={120}
                className="rounded-full border-4 border-teal-100 object-cover"
              />
            </div>

            <div className="flex-1">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h1 className="text-3xl font-bold text-slate-800 mb-1">{patient.name}</h1>
                  <p className="text-slate-500 font-mono">{patient.id}</p>
                </div>
                {getStatusBadge(patient.status)}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <p className="text-xs text-slate-600 mb-1">Age</p>
                  <p className="font-semibold text-slate-800">{patient.age} years</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <p className="text-xs text-slate-600 mb-1">Gender</p>
                  <p className="font-semibold text-slate-800">{patient.gender}</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <p className="text-xs text-slate-600 mb-1">Total Visits</p>
                  <p className="font-semibold text-slate-800">{patient.visits.length}</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-200">
                  <p className="text-xs text-slate-600 mb-1">Last Visit</p>
                  <p className="font-semibold text-slate-800">
                    {new Date(patient.visits[0].date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Medical History */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-6 h-6 text-teal-600" />
            <h2 className="text-xl font-bold text-slate-800">Medical History</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-5 h-5 text-red-600" />
                <h3 className="font-semibold text-slate-800 text-sm">Family History</h3>
              </div>
              <p className="text-sm text-slate-600">{patient.familyHistory}</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-slate-800 text-sm">Medical History</h3>
              </div>
              <p className="text-sm text-slate-600">{patient.pastMedicalHistory}</p>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-5 h-5 text-purple-600" />
                <h3 className="font-semibold text-slate-800 text-sm">Surgical History</h3>
              </div>
              <p className="text-sm text-slate-600">{patient.pastSurgicalHistory}</p>
            </div>
          </div>
        </div>

        {/* Visit Records Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-6 h-6 text-teal-600" />
                <h2 className="text-xl font-bold text-slate-800">Visit Records</h2>
              </div>
              <span className="text-sm text-slate-600">{patient.visits.length} total visits</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Date</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Weight</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Height</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">BP</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">PR</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">RR</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">O₂ Sat</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {patient.visits.map((visit, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-teal-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">
                            {new Date(visit.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                          <p className="text-xs text-slate-500">Visit #{patient.visits.length - idx}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.weight} kg</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.height} cm</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.bp}</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.pr} bpm</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.rr} /min</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.o2}%</td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedVisit(visit)}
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
        </div>
      </div>

      {/* Visit Details Modal */}
      {selectedVisit && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-teal-600 to-teal-700 text-white p-6 rounded-t-2xl">
              <button
                onClick={() => setSelectedVisit(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Visit Details</h3>
                  <p className="text-teal-100 text-sm">
                    {new Date(selectedVisit.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              {/* Vital Signs */}
              <div>
                <h4 className="text-lg font-bold text-slate-800 mb-4">Vital Signs</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Weight className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-semibold text-slate-700">Weight</span>
                    </div>
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.weight} kg</p>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Ruler className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-semibold text-slate-700">Height</span>
                    </div>
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.height} cm</p>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="w-5 h-5 text-red-600" />
                      <span className="text-sm font-semibold text-slate-700">Blood Pressure</span>
                    </div>
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.bp}</p>
                  </div>

                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="w-5 h-5 text-purple-600" />
                      <span className="text-sm font-semibold text-slate-700">Pulse Rate</span>
                    </div>
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.pr} bpm</p>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind className="w-5 h-5 text-orange-600" />
                      <span className="text-sm font-semibold text-slate-700">Respiratory Rate</span>
                    </div>
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.rr} /min</p>
                  </div>

                  <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-5 h-5 text-cyan-600" />
                      <span className="text-sm font-semibold text-slate-700">O₂ Saturation</span>
                    </div>
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.o2}%</p>
                  </div>
                </div>
              </div>

              {/* SOAP Notes */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-slate-800">SOAP Notes</h4>
                
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <h5 className="font-semibold text-slate-800 mb-2">Subjective</h5>
                  <p className="text-slate-600">{selectedVisit.subjective}</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <h5 className="font-semibold text-slate-800 mb-2">Objective</h5>
                  <p className="text-slate-600">{selectedVisit.objective}</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <h5 className="font-semibold text-slate-800 mb-2">Assessment</h5>
                  <p className="text-slate-600">{selectedVisit.assessment}</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                  <h5 className="font-semibold text-slate-800 mb-2">Plan</h5>
                  <p className="text-slate-600">{selectedVisit.plan}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}