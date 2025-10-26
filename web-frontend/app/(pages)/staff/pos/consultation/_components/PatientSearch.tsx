"use client";

import { useState, useEffect, useRef } from "react";
import type { Patient } from "../page";

const MOCK_PATIENTS: Patient[] = [
  { id: "PAT-001", name: "Maria Santos", age: 35, gender: "Female", contact: "0912-345-6789" },
  { id: "PAT-002", name: "Juan Dela Cruz", age: 42, gender: "Male", contact: "0923-456-7890" },
  { id: "PAT-003", name: "Ana Reyes", age: 28, gender: "Female", contact: "0934-567-8901" },
];

interface Props {
  selectedPatient: Patient | null;
  onSelectPatient: (patient: Patient | null) => void;
}

export default function PatientSearch({ selectedPatient, onSelectPatient }: Props) {
  const [search, setSearch] = useState("");
  const [showResults, setShowResults] = useState(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  // Filter patients dynamically
  const filteredPatients = MOCK_PATIENTS.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase())
  );

  // 🧠 Hide dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (resultsRef.current && !resultsRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Patient Information</h2>

      {/* --- SEARCH MODE --- */}
      {!selectedPatient ? (
        <div className="relative" ref={resultsRef}>
          <input
            type="text"
            placeholder="Search patient by name or ID..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />

          {showResults && search && (
            <div className="absolute z-20 w-full mt-2 bg-white border rounded-lg shadow-lg max-h-64 overflow-y-auto">
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <div
                    key={patient.id}
                    onClick={() => {
                      onSelectPatient(patient);
                      setShowResults(false);
                      setSearch("");
                    }}
                    className="p-4 hover:bg-teal-50 cursor-pointer border-b last:border-b-0 transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-900">{patient.name}</p>
                        <p className="text-sm text-gray-600">{patient.id}</p>
                      </div>
                      <div className="text-right text-sm text-gray-600">
                        <p>
                          {patient.age}y/o, {patient.gender}
                        </p>
                        <p>{patient.contact}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-gray-500">No patients found</div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* --- SELECTED PATIENT MODE --- */
        <div className="bg-teal-50 rounded-lg p-4 border-2 border-teal-200">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg font-bold text-gray-900">{selectedPatient.name}</h3>
              <p className="text-sm text-gray-600">{selectedPatient.id}</p>
            </div>
            <button
              onClick={() => onSelectPatient(null)}
              className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded font-medium transition-colors"
            >
              Change
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-xs text-gray-600">Age</p>
              <p className="font-semibold text-gray-900">{selectedPatient.age} years</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Gender</p>
              <p className="font-semibold text-gray-900">{selectedPatient.gender}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Contact</p>
              <p className="font-semibold text-gray-900">{selectedPatient.contact}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
