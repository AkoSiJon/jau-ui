"use client";

import { useState } from "react";
import PatientQueue, { Patient } from "./_components/PatientQueue";
import SoapEditor, { SoapData } from "./_components/SoapEditor";
import StatsCards from "./_components/StatsCards";
import { Calendar } from "lucide-react";

export default function DoctorDashboardPage() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [patients, setPatients] = useState<Patient[]>([
    { 
      id: "P001", 
      name: "Juan Dela Cruz", 
      appointmentTime: "09:00 AM", 
      status: "waiting", 
      age: 25, 
      gender: "Male", 
      familyHistory: "Diabetes", 
      pastMedicalHistory: "Asthma", 
      pastSurgicalHistory: "Appendectomy",
      hasSoapNotes: false
    },
    { 
      id: "P002", 
      name: "Maria Santos", 
      appointmentTime: "09:30 AM", 
      status: "waiting", 
      age: 30, 
      gender: "Female", 
      familyHistory: "Hypertension", 
      pastMedicalHistory: "None", 
      pastSurgicalHistory: "C-section",
      hasSoapNotes: false
    },
    { 
      id: "P003", 
      name: "Jose Ramos", 
      appointmentTime: "10:00 AM", 
      status: "waiting", 
      age: 28, 
      gender: "Male", 
      familyHistory: "None", 
      pastMedicalHistory: "Allergy", 
      pastSurgicalHistory: "None",
      hasSoapNotes: false
    },
    { 
      id: "P004", 
      name: "Ana Reyes", 
      appointmentTime: "10:30 AM", 
      status: "done", 
      age: 35, 
      gender: "Female", 
      familyHistory: "Heart Disease", 
      pastMedicalHistory: "Diabetes", 
      pastSurgicalHistory: "None",
      hasSoapNotes: true
    },
  ]);

  const handleCallPatient = (patient: Patient) => {
    setSelectedPatient(patient);
  };

  const handleEditSoap = (patient: Patient) => {
    setSelectedPatient(patient);
  };

  const handleSaveSoap = (patientId: string, soapData: SoapData) => {
    // Update patient with SOAP notes and mark as completed
    setPatients((prev) =>
      prev.map((p) =>
        p.id === patientId
          ? { ...p, status: "done", hasSoapNotes: true }
          : p
      )
    );
    
    console.log("SOAP Data saved for patient:", patientId, soapData);
    alert("SOAP notes saved successfully! Patient marked as completed.");
    setSelectedPatient(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-2">
            <Calendar className="w-8 h-8 text-teal-600" />
            Doctor Dashboard
          </h1>
          <p className="text-slate-600">Manage your appointments and patient consultations</p>
        </div>

        {/* Stats Cards */}
        <StatsCards patients={patients} />

        {/* Patient Queue */}
        <PatientQueue
          patients={patients}
          setPatients={setPatients}
          onCallPatient={handleCallPatient}
          onEditSoap={handleEditSoap}
        />
      </div>

      {/* SOAP Editor Modal */}
      {selectedPatient && (
        <SoapEditor
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
          onSave={handleSaveSoap}
        />
      )}
    </div>
  );
}