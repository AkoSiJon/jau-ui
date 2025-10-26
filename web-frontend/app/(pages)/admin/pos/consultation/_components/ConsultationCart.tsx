"use client";

import type { Patient } from "../page";

interface Props {
  patient: Patient | null;
  consultationFee: number;
  doctor: string;
  diagnosis: string;
  paymentMethod: string;
  appointmentInfo: string;
  onDoctorChange: (doctor: string) => void;
  onDiagnosisChange: (diagnosis: string) => void;
  onPaymentMethodChange: (method: string) => void;
  onCheckout: () => void;
}

export default function ConsultationCart({
  patient,
  consultationFee,
  doctor,
  diagnosis,
  paymentMethod,
  appointmentInfo,
  onDoctorChange,
  onDiagnosisChange,
  onPaymentMethodChange,
  onCheckout,
}: Props) {
  const subtotal = consultationFee;
  const tax = subtotal * 0.12;
  const total = subtotal + tax;

  const isValid = patient && doctor;
  const isAutoFilledFromAppointment =
    Boolean(doctor) && appointmentInfo?.toLowerCase().includes("appointment");

  return (
    <div className="bg-white rounded-xl shadow-sm sticky top-6 print:relative print:shadow-none print:rounded-none print:w-full print:top-0 print:p-0">
      {/* Header */}
      <div className="p-6 border-b bg-teal-50 print:border-none print:bg-white">
        <h2 className="text-xl font-semibold text-teal-700 print:text-base">
          Consultation Summary
        </h2>
      </div>

      <div className="p-6 space-y-4 print:p-4">
        {/* Patient Info */}
        <div className="bg-gray-50 rounded-lg p-3 print:bg-transparent print:border-b">
          <p className="text-xs text-gray-600 mb-1">Patient</p>
          <p className="font-semibold text-gray-900">
            {patient ? patient.name : "No patient selected"}
          </p>
          {patient && (
            <p className="text-xs text-gray-600 mt-1">
              {patient.age}y/o • {patient.gender}
            </p>
          )}
        </div>

        {/* Consultation Fee */}
        <div className="bg-teal-50 border-2 border-teal-200 rounded-lg p-4 print:border print:bg-transparent">
          <p className="text-sm font-semibold text-gray-700 mb-1">
            General Consultation
          </p>
          <p className="text-2xl font-bold text-teal-700 print:text-black">
            ₱{consultationFee.toFixed(2)}
          </p>
        </div>

        {/* Doctor Input */}
        <div className="print:hidden">
          <label className="block text-sm font-medium mb-2">
            Attending Doctor *
            {appointmentInfo && (
              <span className="ml-2 text-xs text-teal-600 font-normal">
                ({appointmentInfo})
              </span>
            )}
          </label>
          <input
            type="text"
            value={doctor}
            onChange={(e) => onDoctorChange(e.target.value)}
            placeholder="Dr. Full Name"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              isAutoFilledFromAppointment ? "bg-teal-50 border-teal-300" : ""
            }`}
            readOnly={isAutoFilledFromAppointment}
          />
          {isAutoFilledFromAppointment && (
            <p className="text-xs text-teal-600 mt-1">
              ✓ Auto-filled from today's appointment
            </p>
          )}
          {!doctor && appointmentInfo === "No appointment found for today" && (
            <p className="text-xs text-orange-600 mt-1">
              ⚠ No appointment scheduled - please enter doctor manually
            </p>
          )}
        </div>

        {/* Diagnosis */}
        <div className="print:hidden">
          <label className="block text-sm font-medium mb-2">
            Diagnosis / Notes
          </label>
          <textarea
            value={diagnosis}
            onChange={(e) => onDiagnosisChange(e.target.value)}
            placeholder="Enter diagnosis or medical notes..."
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            rows={4}
          />
        </div>

        {/* Payment Method */}
        <div className="print:hidden">
          <label className="block text-sm font-medium mb-2">
            Payment Method *
          </label>
          <select
            value={paymentMethod}
            onChange={(e) => onPaymentMethodChange(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="Cash">Cash</option>
          </select>
        </div>
      </div>

      {/* Summary Section */}
      <div className="p-6 border-t space-y-3 print:p-4 print:border-t">
        <div className="flex justify-between text-sm">
          <span>Consultation Fee:</span>
          <span>₱{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Tax (12%):</span>
          <span>₱{tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xl font-bold border-t pt-3 print:text-base">
          <span>Total:</span>
          <span className="text-teal-700 print:text-black">
            ₱{total.toFixed(2)}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 print:hidden">
          <button
            onClick={() => window.print()}
            className="flex-1 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors"
          >
            Print
          </button>
          <button
            onClick={onCheckout}
            disabled={!isValid}
            className="flex-1 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Process Payment
          </button>
        </div>

        {!isValid && (
          <p className="text-xs text-red-600 text-center print:hidden">
            Please select patient and enter doctor name
          </p>
        )}
      </div>
    </div>
  );
}
