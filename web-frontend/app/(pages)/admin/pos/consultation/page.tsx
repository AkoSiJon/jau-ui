"use client";

import { useState, useEffect } from "react";
import PatientSearch from "./_components/PatientSearch";
import ConsultationCart from "./_components/ConsultationCart";
import ConsultationReceipt from "./_components/ConsultationReceipt";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  contact: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: "pending" | "completed" | "cancelled";
}

export interface ClinicTransaction {
  id: string;
  type: "clinic";
  date: string;
  patient: Patient;
  consultationFee: number;
  doctor: string;
  diagnosis: string;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  cashier: string;
}

const CONSULTATION_FEE = 500;

// ✅ Mock today's appointments
const TODAYS_APPOINTMENTS: Appointment[] = [
  {
    id: "APT-001",
    patientId: "PAT-001",
    patientName: "Maria Santos",
    doctorId: "DOC-001",
    doctorName: "Dr. Jane Smith",
    date: new Date().toISOString().split("T")[0],
    time: "10:00 AM",
    status: "pending",
  },
  {
    id: "APT-002",
    patientId: "PAT-002",
    patientName: "Juan Dela Cruz",
    doctorId: "DOC-002",
    doctorName: "Dr. Robert Chen",
    date: new Date().toISOString().split("T")[0],
    time: "11:00 AM",
    status: "pending",
  },
  {
    id: "APT-003",
    patientId: "PAT-003",
    patientName: "Ana Reyes",
    doctorId: "DOC-001",
    doctorName: "Dr. Jane Smith",
    date: new Date().toISOString().split("T")[0],
    time: "02:00 PM",
    status: "pending",
  },
];

export default function ClinicPOSPage() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [doctor, setDoctor] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastTransaction, setLastTransaction] = useState<ClinicTransaction | null>(null);
  const [appointmentInfo, setAppointmentInfo] = useState<string>("");

  // ✅ Auto-fill doctor info based on appointment if patient is selected
  useEffect(() => {
    if (selectedPatient) {
      const today = new Date().toISOString().split("T")[0];
      const appointment = TODAYS_APPOINTMENTS.find(
        (apt) => apt.patientId === selectedPatient.id && apt.date === today
      );

      if (appointment) {
        setDoctor(appointment.doctorName);
        setAppointmentInfo(`Appointment: ${appointment.time}`);
      } else {
        setDoctor("");
        setAppointmentInfo("No appointment found for today");
      }
    } else {
      setDoctor("");
      setAppointmentInfo("");
    }
  }, [selectedPatient]);

  // ✅ Checkout logic
  const handleCheckout = () => {
    if (!selectedPatient) {
      alert("Please select a patient");
      return;
    }

    if (!doctor) {
      alert("Please enter doctor's name");
      return;
    }

    const subtotal = CONSULTATION_FEE;
    const tax = subtotal * 0.12;
    const total = subtotal + tax;

    const transaction: ClinicTransaction = {
      id: `CLN-${Date.now()}`,
      type: "clinic",
      date: new Date().toISOString(),
      patient: selectedPatient,
      consultationFee: CONSULTATION_FEE,
      doctor,
      diagnosis,
      subtotal,
      tax,
      total,
      paymentMethod,
      cashier: "Current User",
    };

    setLastTransaction(transaction);
    setShowReceipt(true);

    // ✅ Reset form
    setSelectedPatient(null);
    setDoctor("");
    setDiagnosis("");
    setAppointmentInfo("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-teal-700">Clinic Consultation</h1>
          <p className="text-gray-600 mt-1">Record patient consultations and payments</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left section */}
          <div className="lg:col-span-2">
            <PatientSearch
              selectedPatient={selectedPatient}
              onSelectPatient={setSelectedPatient}
            />

            {/* Consultation Info */}
            <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
              <h2 className="text-xl font-semibold mb-4 text-teal-700">
                Consultation Service
              </h2>
              <div className="bg-teal-50 border-2 border-teal-200 rounded-lg p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      General Consultation
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Standard medical consultation and check-up
                    </p>
                    {appointmentInfo && (
                      <p className="text-sm text-teal-700 mt-2 font-medium">
                        {appointmentInfo}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-teal-700">
                      ₱{CONSULTATION_FEE.toFixed(2)}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">Fixed Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side (Cart) */}
          <div className="lg:col-span-1">
            <ConsultationCart
              patient={selectedPatient}
              consultationFee={CONSULTATION_FEE}
              doctor={doctor}
              diagnosis={diagnosis}
              paymentMethod={paymentMethod}
              appointmentInfo={appointmentInfo}
              onDoctorChange={setDoctor}
              onDiagnosisChange={setDiagnosis}
              onPaymentMethodChange={setPaymentMethod}
              onCheckout={handleCheckout}
            />
          </div>
        </div>
      </div>

      {/* Receipt Modal */}
      {showReceipt && lastTransaction && (
        <ConsultationReceipt
          transaction={lastTransaction}
          onClose={() => setShowReceipt(false)}
        />
      )}
    </div>
  );
}
