"use client";

import { useState } from "react";
import { Calendar, Clock, ChevronLeft, ChevronRight, CheckCircle, XCircle, Save } from "lucide-react";

interface TimeSlot {
  time: string;
  available: boolean;
}

// Generate time slots from 8:00 AM to 5:00 PM in 30-minute intervals
const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let hour = 8; hour < 17; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const hourStr = hour.toString().padStart(2, "0");
      const minuteStr = minute.toString().padStart(2, "0");
      
      // Calculate end time (30 minutes later)
      const endMinute = minute + 30;
      const endHour = endMinute >= 60 ? hour + 1 : hour;
      const endMin = endMinute >= 60 ? 0 : endMinute;
      
      // Convert to 12-hour format for start time
      const suffix = hour >= 12 ? "PM" : "AM";
      const hour12 = hour % 12 === 0 ? 12 : hour % 12;
      
      // Convert to 12-hour format for end time
      const endSuffix = endHour >= 12 ? "PM" : "AM";
      const endHour12 = endHour % 12 === 0 ? 12 : endHour % 12;
      
      const timeFormatted = `${hour12}:${minuteStr} ${suffix} - ${endHour12}:${endMin.toString().padStart(2, "0")} ${endSuffix}`;
      
      slots.push({
        time: timeFormatted,
        available: true,
      });
    }
  }
  return slots;
};

export default function DoctorCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [slots, setSlots] = useState<Record<string, TimeSlot[]>>({});

  const dateKey = selectedDate.toISOString().split("T")[0];
  const currentSlots = slots[dateKey] || generateTimeSlots();

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);
  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const hasModifiedSlots = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const key = date.toISOString().split("T")[0];
    return slots[key] !== undefined;
  };

  const isDateSelected = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return selectedDate.toDateString() === date.toDateString();
  };

  const handleDateSelect = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(date);
  };

  const toggleSlotAvailability = (index: number) => {
    const updatedSlots = [...currentSlots];
    updatedSlots[index] = {
      ...updatedSlots[index],
      available: !updatedSlots[index].available,
    };

    setSlots((prev) => ({
      ...prev,
      [dateKey]: updatedSlots,
    }));
  };

  const handleSave = () => {
    alert("Schedule saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-2">
            <Calendar className="w-8 h-8 text-teal-600" />
            Doctor's Schedule
          </h1>
          <p className="text-slate-600">Manage your availability and time slots</p>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Selected Date</p>
                <p className="text-lg font-bold text-slate-800">
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl border border-teal-200 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600 mb-1">Working Hours</p>
                <p className="text-lg font-semibold text-slate-800">8:00 AM - 5:00 PM</p>
                <p className="text-xs text-slate-500 mt-1">30-minute intervals</p>
              </div>
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <Clock className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar Section */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">{monthName}</h2>
              <div className="flex gap-2">
                <button
                  onClick={handlePrevMonth}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 text-slate-600" />
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <ChevronRight className="w-5 h-5 text-slate-600" />
                </button>
              </div>
            </div>

            {/* Days of Week */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-semibold text-slate-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: firstDay }).map((_, idx) => (
                <div key={`empty-${idx}`} className="aspect-square"></div>
              ))}
              
              {Array.from({ length: daysInMonth }).map((_, idx) => {
                const day = idx + 1;
                const hasModified = hasModifiedSlots(day);
                const selected = isDateSelected(day);
                
                return (
                  <button
                    key={day}
                    onClick={() => handleDateSelect(day)}
                    className={`relative aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium transition-all
                      ${selected 
                        ? 'bg-teal-600 text-white shadow-lg scale-105' 
                        : hasModified
                        ? 'bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200'
                        : 'hover:bg-slate-100 text-slate-700'
                      }
                    `}
                  >
                    {day}
                    {hasModified && !selected && (
                      <div className="absolute bottom-1 flex gap-0.5">
                        <div className="w-1 h-1 bg-teal-600 rounded-full"></div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-6 mt-6 pt-6 border-t border-slate-200 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-teal-600 rounded"></div>
                <span className="text-slate-600">Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-teal-50 border border-teal-200 rounded relative">
                  <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-teal-600 rounded-full"></div>
                </div>
                <span className="text-slate-600">Modified Schedule</span>
              </div>
            </div>
          </div>

          {/* Time Slots Panel */}
          <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-800 mb-1">Time Slots</h2>
              <p className="text-sm text-slate-600">
                {selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>

            <div className="mb-4 flex items-center gap-4 text-xs p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-100 border-2 border-green-500 rounded"></div>
                <span className="text-slate-600">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-100 border-2 border-red-500 rounded"></div>
                <span className="text-slate-600">Unavailable</span>
              </div>
            </div>

            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
              {currentSlots.map((slot, index) => (
                <button
                  key={index}
                  onClick={() => toggleSlotAvailability(index)}
                  className={`
                    w-full px-4 py-3 rounded-lg border-2 font-medium text-sm transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]
                    ${
                      slot.available
                        ? "bg-green-50 border-green-500 text-green-700 hover:bg-green-100"
                        : "bg-red-50 border-red-500 text-red-700 hover:bg-red-100"
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{slot.time}</span>
                    {slot.available ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={handleSave}
              className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition-colors"
            >
              <Save size={18} />
              Save Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}