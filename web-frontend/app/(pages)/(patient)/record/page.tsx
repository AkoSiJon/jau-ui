"use client";
import { useState } from "react";
import Image from "next/image";
import { Eye, Edit2, X, User, Calendar, Activity, Heart, Wind, Droplets, Save, XCircle } from "lucide-react";

type Patient = {
  id: number;
  name: string;
  age: number;
  gender: string;
  photo: string;
  familyHistory: string;
  pastMedicalHistory: string;
  pastSurgicalHistory: string;
};

type Visit = {
  id: number;
  date: string;
  weight: string;
  height: string;
  bp: string;
  pr: string;
  rr: string;
  o2Sat: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
};

const initialPatient: Patient = {
  id: 1,
  name: "John Doe",
  age: 45,
  gender: "Male",
  photo: "/assets/patient.jpg", 
  familyHistory: "Hypertension, Diabetes",
  pastMedicalHistory: "Asthma",
  pastSurgicalHistory: "Appendectomy in 2010",
};

const visits: Visit[] = [
  {
    id: 1,
    date: "2025-08-10",
    weight: "70kg",
    height: "175cm",
    bp: "120/80",
    pr: "72",
    rr: "18",
    o2Sat: "98%",
    subjective: "Patient complains of mild chest pain.",
    objective: "BP stable, HR normal.",
    assessment: "Possible angina.",
    plan: "Recommend ECG, continue monitoring.",
  },
  {
    id: 2,
    date: "2025-07-15",
    weight: "71kg",
    height: "175cm",
    bp: "130/85",
    pr: "78",
    rr: "19",
    o2Sat: "97%",
    subjective: "Follow-up for hypertension.",
    objective: "BP slightly elevated.",
    assessment: "Hypertension stage 1.",
    plan: "Increase exercise, low-salt diet.",
  },
  {
    id: 3,
    date: "2025-06-20",
    weight: "72kg",
    height: "175cm",
    bp: "125/82",
    pr: "75",
    rr: "18",
    o2Sat: "98%",
    subjective: "Routine checkup.",
    objective: "All vitals normal.",
    assessment: "Patient in good health.",
    plan: "Continue current lifestyle.",
  },
];

export default function PatientRecordPage() {
  const [patient, setPatient] = useState(initialPatient);
  const [editing, setEditing] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Patient Record</h1>
          <p className="text-slate-600">View and manage patient information and visit history</p>
        </div>

        {/* Patient Details Card */}
        <div className="bg-white shadow-sm rounded-2xl border border-slate-200 p-6 mb-6">
          {editing ? (
            <form onSubmit={handleUpdate} className="space-y-6">
              <div className="flex items-center gap-6 pb-6 border-b border-slate-200">
                <div className="relative">
                  <Image
                    src={patient.photo}
                    alt="Patient Photo"
                    width={120}
                    height={120}
                    className="rounded-full border-4 border-teal-100 object-cover"
                  />
                  <button
                    type="button"
                    className="absolute bottom-0 right-0 w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center text-white hover:bg-teal-700 transition-colors"
                  >
                    <Edit2 size={14} />
                  </button>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-slate-800 mb-2">Edit Patient Information</h2>
                  <p className="text-sm text-slate-600">Update patient details below</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    value={patient.name}
                    onChange={(e) => setPatient({ ...patient, name: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Age</label>
                  <input
                    type="number"
                    value={patient.age}
                    onChange={(e) => setPatient({ ...patient, age: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Gender</label>
                  <select
                    value={patient.gender}
                    onChange={(e) => setPatient({ ...patient, gender: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Family History</label>
                  <input
                    type="text"
                    value={patient.familyHistory}
                    onChange={(e) => setPatient({ ...patient, familyHistory: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Past Medical History</label>
                  <textarea
                    value={patient.pastMedicalHistory}
                    onChange={(e) => setPatient({ ...patient, pastMedicalHistory: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                    rows={2}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Past Surgical History</label>
                  <textarea
                    value={patient.pastSurgicalHistory}
                    onChange={(e) => setPatient({ ...patient, pastSurgicalHistory: e.target.value })}
                    className="w-full border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                    rows={2}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="px-6 py-2.5 border-2 border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium flex items-center gap-2"
                >
                  <XCircle size={18} />
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium flex items-center gap-2"
                >
                  <Save size={18} />
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative">
                <Image
                  src={patient.photo}
                  alt="Patient Photo"
                  width={140}
                  height={140}
                  className="rounded-full border-4 border-teal-100 object-cover"
                />
              </div>

              <div className="flex-1 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-1">{patient.name}</h2>
                    <div className="flex gap-4 text-sm text-slate-600">
                      <span>{patient.age} years old</span>
                      <span>•</span>
                      <span>{patient.gender}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setEditing(true)}
                    className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium flex items-center gap-2"
                  >
                    <Edit2 size={16} />
                    Edit
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-5 h-5 text-teal-600" />
                      <h3 className="font-semibold text-slate-700 text-sm">Family History</h3>
                    </div>
                    <p className="text-sm text-slate-600">{patient.familyHistory}</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-5 h-5 text-teal-600" />
                      <h3 className="font-semibold text-slate-700 text-sm">Medical History</h3>
                    </div>
                    <p className="text-sm text-slate-600">{patient.pastMedicalHistory}</p>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="w-5 h-5 text-teal-600" />
                      <h3 className="font-semibold text-slate-700 text-sm">Surgical History</h3>
                    </div>
                    <p className="text-sm text-slate-600">{patient.pastSurgicalHistory}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Visit Records */}
        <div className="bg-white shadow-sm rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">Visit Records</h3>
                <p className="text-sm text-slate-600">{visits.length} total visits</p>
              </div>
              <Calendar className="w-6 h-6 text-teal-600" />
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
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {visits.map((visit) => (
                  <tr key={visit.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-teal-50 rounded-lg flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-teal-600" />
                        </div>
                        <span className="font-medium text-slate-800">
                          {new Date(visit.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.weight}</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.height}</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.bp}</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.pr}</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.rr}</td>
                    <td className="px-6 py-4 text-center text-slate-700">{visit.o2Sat}</td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedVisit(visit)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium text-sm"
                      >
                        <Eye size={16} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal for Visit Details */}
      {selectedVisit && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 z-50">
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
                      <Activity className="w-5 h-5 text-blue-600" />
                      <span className="text-sm font-semibold text-slate-700">Weight</span>
                    </div>
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.weight}</p>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="w-5 h-5 text-green-600" />
                      <span className="text-sm font-semibold text-slate-700">Height</span>
                    </div>
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.height}</p>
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
                    <p className="text-xl font-bold text-slate-800">{selectedVisit.o2Sat}</p>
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