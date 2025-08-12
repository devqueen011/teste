import { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  User,
  Filter,
  Download,
  Plus,
} from "lucide-react";
import { EventModal, ScheduleEvent } from "./EventModal";

const timeSlots = [
  "8:00 AM",
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const initialScheduleData: ScheduleEvent[] = [
  {
    id: 1,
    course: "Graphic Fundamentals",
    code: "ART101",
    professor: "Prof. Smith",
    time: "9:00 AM - 10:30 AM",
    location: "Design Studio A",
    day: "Monday",
    color: "bg-[#E6F2FF]",
    startHour: 9,
    duration: 1.5,
  },
  {
    id: 2,
    course: "Advanced Web Design",
    code: "ITD201",
    professor: "Dr. Johnson",
    time: "1:30 PM - 3:00 PM",
    location: "Computer Lab 3",
    day: "Tuesday",
    color: "bg-[#FFF9E6]",
    startHour: 13.5,
    duration: 1.5,
  },
  {
    id: 3,
    course: "Graphic Fundamentals",
    code: "ART101",
    professor: "Prof. Smith",
    time: "9:00 AM - 10:30 AM",
    location: "Design Studio A",
    day: "Wednesday",
    color: "bg-[#E6F2FF]",
    startHour: 9,
    duration: 1.5,
  },
  {
    id: 4,
    course: "3D Animation Techniques",
    code: "ANI301",
    professor: "Dr. Martinez",
    time: "2:00 PM - 5:00 PM",
    location: "Animation Studio",
    day: "Wednesday",
    color: "bg-[#F8F9FA]",
    startHour: 14,
    duration: 3,
  },
  {
    id: 5,
    course: "Advanced Web Design",
    code: "ITD201",
    professor: "Dr. Johnson",
    time: "1:30 PM - 3:00 PM",
    location: "Computer Lab 3",
    day: "Thursday",
    color: "bg-[#FFF9E6]",
    startHour: 13.5,
    duration: 1.5,
  },
  {
    id: 6,
    course: "User Experience Research",
    code: "UXD301",
    professor: "Prof. Davis",
    time: "11:00 AM - 12:30 PM",
    location: "Design Lab 2",
    day: "Saturday",
    color: "bg-[#FEFBF3]",
    startHour: 11,
    duration: 1.5,
  },
];

export function ScheduleView() {
  // Get current day for highlighting
  const currentDay = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  // State management
  const [scheduleData, setScheduleData] =
    useState<ScheduleEvent[]>(initialScheduleData);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(
    null,
  );
  const [selectedDay, setSelectedDay] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<number>(0);

  // Event handlers
  const handleEventClick = (event: ScheduleEvent) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleSlotClick = (day: string, timeIndex: number) => {
    const hour = timeIndex + 8; // Start from 8 AM
    setSelectedDay(day);
    setSelectedTime(hour);
    setSelectedEvent(null);
    setIsModalOpen(true);
  };

  const handleSaveEvent = (event: ScheduleEvent) => {
    if (selectedEvent) {
      // Update existing event
      setScheduleData((prev) =>
        prev.map((item) => (item.id === event.id ? event : item)),
      );
    } else {
      // Add new event
      setScheduleData((prev) => [...prev, event]);
    }
  };

  const handleDeleteEvent = (eventId: number) => {
    setScheduleData((prev) => prev.filter((item) => item.id !== eventId));
  };

  const handleAddEventClick = () => {
    setSelectedEvent(null);
    setSelectedDay("");
    setSelectedTime(0);
    setIsModalOpen(true);
  };

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-[#0C1E33] flex items-center gap-3">
            <Calendar className="w-6 h-6 text-[#D7CE07]" />
            My Schedule
          </h1>
          <div className="flex items-center gap-3">
            <button
              onClick={handleAddEventClick}
              className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Event
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] hover:bg-gray-50 text-sm">
              <Filter className="w-3.5 h-3.5" />
              Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium">
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-[#0C1E33]">
            January 8 - 14, 2024
          </h2>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-[#D7CE07]/10 rounded transition-colors">
              <svg
                className="w-5 h-5 text-[#495D72]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <span className="text-sm text-[#D7CE07] font-medium bg-[#D7CE07]/10 px-3 py-1 rounded">
              Week 2
            </span>
            <button className="p-2 hover:bg-[#D7CE07]/10 rounded transition-colors">
              <svg
                className="w-5 h-5 text-[#495D72]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="bg-white border border-[#CED8E5] rounded-lg overflow-hidden">
        {/* Header Row */}
        <div className="grid grid-cols-8 border-b border-[#CED8E5]">
          <div className="p-4 bg-[#F4F6F7] text-[#495D72] text-sm font-medium"></div>
          {weekDays.map((day) => (
            <div
              key={day}
              className={`p-4 text-center ${
                day === currentDay
                  ? "bg-[#D7CE07]/20 border-t-2 border-[#D7CE07]"
                  : "bg-[#F4F6F7]"
              }`}
            >
              <div
                className={`font-medium text-sm ${
                  day === currentDay ? "text-[#0C1E33]" : "text-[#0C1E33]"
                }`}
              >
                {day}
              </div>
              <div
                className={`text-xs mt-1 ${
                  day === currentDay ? "text-[#0C1E33]" : "text-[#495D72]"
                }`}
              >
                {day === "Monday"
                  ? "Jan 8"
                  : day === "Tuesday"
                    ? "Jan 9"
                    : day === "Wednesday"
                      ? "Jan 10"
                      : day === "Thursday"
                        ? "Jan 11"
                        : day === "Friday"
                          ? "Jan 12"
                          : day === "Saturday"
                            ? "Jan 13"
                            : "Jan 14"}
              </div>
            </div>
          ))}
        </div>

        {/* Time Slots */}
        <div className="grid grid-cols-8">
          {/* Time Column */}
          <div className="border-r border-[#CED8E5]">
            {timeSlots.map((time) => (
              <div
                key={time}
                className="h-16 p-3 border-b border-[#CED8E5] flex items-center"
              >
                <span className="text-[#495D72] text-sm">{time}</span>
              </div>
            ))}
          </div>

          {/* Schedule Columns */}
          {weekDays.map((day) => (
            <div
              key={day}
              className={`border-r border-[#CED8E5] relative ${
                day === currentDay ? "bg-[#D7CE07]/5" : ""
              }`}
            >
              {timeSlots.map((time, index) => (
                <div
                  key={time}
                  className="h-16 border-b border-[#CED8E5] hover:bg-gray-50 cursor-pointer group transition-colors"
                  onClick={() => handleSlotClick(day, index)}
                >
                  <div className="opacity-0 group-hover:opacity-100 flex items-center justify-center h-full text-[#495D72] text-xs transition-opacity">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              ))}

              {/* Schedule Items */}
              {scheduleData
                .filter((item) => item.day === day)
                .map((item) => {
                  const topPosition = (item.startHour - 8) * 64; // 64px per hour
                  const height = item.duration * 64;

                  return (
                    <div
                      key={item.id}
                      className={`absolute left-1 right-1 ${item.color} border border-gray-200 rounded-md p-2 shadow-sm cursor-pointer hover:shadow-md transition-shadow hover:border-[#D7CE07]`}
                      style={{
                        top: `${topPosition}px`,
                        height: `${height - 4}px`,
                        zIndex: 10,
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEventClick(item);
                      }}
                    >
                      <div className="text-[#0C1E33] text-xs font-semibold mb-1 truncate">
                        {item.course}
                      </div>
                      <div className="text-[#0C1E33] text-xs opacity-75 mb-1">
                        {item.code}
                      </div>
                      <div className="flex items-center gap-1 text-[#495D72] text-xs mb-1">
                        <Clock className="w-3 h-3" />
                        <span className="truncate">{item.time}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#495D72] text-xs mb-1">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{item.location}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#495D72] text-xs">
                        <User className="w-3 h-3" />
                        <span className="truncate">{item.professor}</span>
                      </div>
                    </div>
                  );
                })}
            </div>
          ))}
        </div>
      </div>

      {/* Today's Schedule Summary */}
      <div className="mt-8 bg-white border border-[#CED8E5] rounded-lg p-6">
        <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
          <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
          Today's Classes
        </h3>
        <div className="space-y-4">
          {scheduleData
            .filter((item) => item.day === "Wednesday") // Assuming today is Wednesday
            .map((item) => (
              <div
                key={item.id}
                className={`${item.color} border border-gray-200 rounded-lg p-4`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-[#0C1E33] font-semibold text-sm">
                    {item.course}
                  </h4>
                  <span className="text-[#495D72] text-sm">{item.code}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm text-[#495D72]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {item.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {item.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {item.professor}
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Event Modal */}
      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        event={selectedEvent}
        selectedDay={selectedDay}
        selectedTime={selectedTime}
      />
    </div>
  );
}
