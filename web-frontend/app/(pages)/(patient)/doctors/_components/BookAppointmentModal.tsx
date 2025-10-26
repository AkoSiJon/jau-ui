"use client";
import React, { useState, useRef } from "react";
import { X, Calendar, Clock, FileText, User } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

interface Props {
  doctorName: string;
  isOpen: boolean;
  onClose: () => void;
}

const availableDates = [
  new Date("2025-10-24"),
  new Date("2025-08-26"),
  new Date("2025-08-28"),
];

const availableTimes = ["09:00 AM", "10:00 AM", "01:00 PM", "02:00 PM"];

const BookAppointmentModal: React.FC<Props> = ({
  doctorName,
  isOpen,
  onClose,
}) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState("");
  const [pmhx, setPmhx] = useState("");
  const [famhx, setFamhx] = useState("");
  const [pshx, setPshx] = useState("");
  const [reason, setReason] = useState("");

  const pmhxRef = useRef<HTMLTextAreaElement>(null);
  const famhxRef = useRef<HTMLTextAreaElement>(null);
  const pshxRef = useRef<HTMLTextAreaElement>(null);
  const reasonRef = useRef<HTMLTextAreaElement>(null);

  if (!isOpen) return null;

  const handleNext = () => setStep(2);
  const handlePrev = () => setStep(1);

  const handleSubmit = () => {
    console.log({ doctorName, selectedDate, selectedTime, pmhx, famhx, pshx, reason });
    alert("Appointment booked successfully!");
    onClose();
  };

  const autoResize = (ref: React.RefObject<HTMLTextAreaElement | null>) => {
    if (ref.current) {
      ref.current.style.height = "auto";
      ref.current.style.height = ref.current.scrollHeight + "px";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[95vh] flex flex-col shadow-2xl">
        {/* Header - Fixed */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white p-6 rounded-t-2xl relative flex-shrink-0">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors z-10"
          >
            <X size={24} />
          </button>
          
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Book Appointment</h2>
              <p className="text-teal-100 text-sm">with {doctorName}</p>
            </div>
          </div>

          {/* Step Progress */}
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="h-2 bg-white/30 rounded-full overflow-hidden mb-2">
                <div
                  className={`h-full bg-white transition-all duration-300 ${
                    step >= 1 ? "w-full" : "w-0"
                  }`}
                ></div>
              </div>
              <span className="text-xs text-white/90 font-medium">Schedule</span>
            </div>
            <div className="flex-1">
              <div className="h-2 bg-white/30 rounded-full overflow-hidden mb-2">
                <div
                  className={`h-full bg-white transition-all duration-300 ${
                    step >= 2 ? "w-full" : "w-0"
                  }`}
                ></div>
              </div>
              <span className="text-xs text-white/90 font-medium text-right block">Medical Info</span>
            </div>
          </div>
        </div>

        {/* Content - Scrollable */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 1 && (
            <div className="space-y-6">
              {/* Date Selection */}
              <div>
                <label className="flex items-center gap-2 text-slate-700 font-semibold mb-3 text-base">
                  <Calendar className="w-5 h-5 text-teal-600" />
                  Select Date
                </label>
                <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
                  <style jsx global>{`
                    .rdp {
                      --rdp-cell-size: 40px;
                      --rdp-accent-color: #0d9488;
                      --rdp-background-color: #0d9488;
                      margin: 0 auto;
                    }
                    .rdp-months {
                      justify-content: center;
                    }
                    .rdp-month {
                      width: 100%;
                    }
                    .rdp-table {
                      max-width: 100%;
                      margin: 0 auto;
                    }
                    .rdp-head_cell {
                      color: #64748b;
                      font-weight: 600;
                      font-size: 0.875rem;
                    }
                    .rdp-cell {
                      padding: 2px;
                    }
                    .rdp-button {
                      border-radius: 8px;
                      font-weight: 500;
                    }
                    .rdp-day_selected {
                      background-color: #0d9488 !important;
                      color: white !important;
                      font-weight: 600;
                    }
                    .rdp-day_disabled {
                      color: #cbd5e1;
                      cursor: not-allowed;
                    }
                    .rdp-day:not(.rdp-day_disabled):not(.rdp-day_selected):hover {
                      background-color: #f1f5f9;
                    }
                  `}</style>
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) =>
                      !availableDates.some(
                        (d) => d.toDateString() === date.toDateString()
                      )
                    }
                  />
                </div>
              </div>

              {/* Time Selection */}
              <div>
                <label className="flex items-center gap-2 text-slate-700 font-semibold mb-3 text-base">
                  <Clock className="w-5 h-5 text-teal-600" />
                  Select Time
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {availableTimes.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`p-3 rounded-lg border-2 transition-all font-medium text-sm ${
                        selectedTime === time
                          ? "border-teal-600 bg-teal-50 text-teal-700"
                          : "border-slate-200 hover:border-teal-300 text-slate-600"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="flex items-center gap-2 text-slate-700 font-semibold mb-3 text-base">
                  <FileText className="w-5 h-5 text-teal-600" />
                  Reason for Visit
                </label>
                <textarea
                  ref={reasonRef}
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    autoResize(reasonRef);
                  }}
                  placeholder="Describe your symptoms or reason for checkup..."
                  className="w-full border border-slate-200 rounded-lg p-4 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none min-h-[100px] text-sm"
                  rows={3}
                />
              </div>

              <button
                onClick={handleNext}
                disabled={!selectedDate || !selectedTime || !reason}
                className="w-full bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-colors shadow-lg hover:shadow-xl text-base"
              >
                Continue to Medical History
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> This information helps your doctor prepare for your consultation. All fields are optional but recommended.
                </p>
              </div>

              <div>
                <label className="text-slate-700 font-semibold mb-2 block text-base">
                  Past Medical History (PMHx)
                </label>
                <textarea
                  ref={pmhxRef}
                  value={pmhx}
                  onChange={(e) => {
                    setPmhx(e.target.value);
                    autoResize(pmhxRef);
                  }}
                  placeholder="Any previous illnesses, chronic conditions, or ongoing treatments..."
                  className="w-full border border-slate-200 rounded-lg p-4 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none min-h-[100px] text-sm"
                  rows={3}
                />
              </div>

              <div>
                <label className="text-slate-700 font-semibold mb-2 block text-base">
                  Family Medical History (FMHx)
                </label>
                <textarea
                  ref={famhxRef}
                  value={famhx}
                  onChange={(e) => {
                    setFamhx(e.target.value);
                    autoResize(famhxRef);
                  }}
                  placeholder="Any hereditary conditions or illnesses in your family..."
                  className="w-full border border-slate-200 rounded-lg p-4 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none min-h-[100px] text-sm"
                  rows={3}
                />
              </div>

              <div>
                <label className="text-slate-700 font-semibold mb-2 block text-base">
                  Past Surgical History (PSHx)
                </label>
                <textarea
                  ref={pshxRef}
                  value={pshx}
                  onChange={(e) => {
                    setPshx(e.target.value);
                    autoResize(pshxRef);
                  }}
                  placeholder="Any previous surgeries or procedures..."
                  className="w-full border border-slate-200 rounded-lg p-4 focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none min-h-[100px] text-sm"
                  rows={3}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handlePrev}
                  className="flex-1 border-2 border-slate-300 text-slate-700 font-semibold py-4 rounded-xl hover:bg-slate-50 transition-colors text-base"
                >
                  Back
                </button>
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 rounded-xl transition-colors shadow-lg hover:shadow-xl text-base"
                >
                  Confirm Appointment
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookAppointmentModal;