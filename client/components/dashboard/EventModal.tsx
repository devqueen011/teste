import { useState, useEffect } from "react";
import { X, Calendar, Clock, MapPin, User, Trash2 } from "lucide-react";

export interface ScheduleEvent {
  id: number;
  course: string;
  code: string;
  professor: string;
  time: string;
  location: string;
  day: string;
  color: string;
  startHour: number;
  duration: number;
}

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: ScheduleEvent) => void;
  onDelete?: (eventId: number) => void;
  event?: ScheduleEvent | null;
  selectedDay?: string;
  selectedTime?: number;
}

const colors = [
  { name: "Light Blue", value: "bg-blue-100 text-black" },
  { name: "Soft Yellow", value: "bg-yellow-100 text-black" },
  { name: "Light Gray", value: "bg-gray-100 text-black" },
  { name: "Pale Blue", value: "bg-cyan-100 text-black" },
  { name: "Cream", value: "bg-orange-100 text-black" },
];

export function EventModal({
  isOpen,
  onClose,
  onSave,
  onDelete,
  event,
  selectedDay,
  selectedTime,
}: EventModalProps) {
  const [formData, setFormData] = useState<Partial<ScheduleEvent>>({
    course: "",
    code: "",
    professor: "",
    time: "",
    location: "",
    day: selectedDay || "Monday",
    color: "bg-blue-100 text-black",
    startHour: selectedTime || 9,
    duration: 1.5,
  });

  useEffect(() => {
    if (event) {
      setFormData(event);
    } else if (selectedDay || selectedTime) {
      setFormData((prev) => ({
        ...prev,
        day: selectedDay || prev.day,
        startHour: selectedTime || prev.startHour,
        time: selectedTime
          ? `${selectedTime}:00 ${selectedTime >= 12 ? "PM" : "AM"} - ${selectedTime + 1}:30 ${selectedTime + 1 >= 12 ? "PM" : "AM"}`
          : prev.time,
      }));
    }
  }, [event, selectedDay, selectedTime]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newEvent: ScheduleEvent = {
      id: event?.id || Date.now(),
      course: formData.course || "",
      code: formData.code || "",
      professor: formData.professor || "",
      time: formData.time || "",
      location: formData.location || "",
      day: formData.day || "Monday",
      color: formData.color || "bg-gray-100",
      startHour: formData.startHour || 9,
      duration: formData.duration || 1.5,
    };

    onSave(newEvent);
    onClose();
  };

  const handleDelete = () => {
    if (event?.id && onDelete) {
      onDelete(event.id);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#0C1E33]">
            {event ? "Edit Event" : "Add New Event"}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#0C1E33] mb-1">
              Course Name
            </label>
            <input
              type="text"
              value={formData.course}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, course: e.target.value }))
              }
              className="w-full px-3 py-2 border border-[#CED8E5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D7CE07]"
              placeholder="e.g., Graphic Fundamentals"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0C1E33] mb-1">
              Course Code
            </label>
            <input
              type="text"
              value={formData.code}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, code: e.target.value }))
              }
              className="w-full px-3 py-2 border border-[#CED8E5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D7CE07]"
              placeholder="e.g., ART101"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0C1E33] mb-1">
              Professor
            </label>
            <input
              type="text"
              value={formData.professor}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, professor: e.target.value }))
              }
              className="w-full px-3 py-2 border border-[#CED8E5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D7CE07]"
              placeholder="e.g., Prof. Smith"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0C1E33] mb-1">
              Location
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, location: e.target.value }))
              }
              className="w-full px-3 py-2 border border-[#CED8E5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D7CE07]"
              placeholder="e.g., Design Studio A"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#0C1E33] mb-1">
                Day
              </label>
              <select
                value={formData.day}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, day: e.target.value }))
                }
                className="w-full px-3 py-2 border border-[#CED8E5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D7CE07]"
              >
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
                <option value="Saturday">Saturday</option>
                <option value="Sunday">Sunday</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#0C1E33] mb-1">
                Start Time
              </label>
              <select
                value={formData.startHour}
                onChange={(e) => {
                  const hour = Number(e.target.value);
                  setFormData((prev) => ({
                    ...prev,
                    startHour: hour,
                    time: `${hour}:00 ${hour >= 12 ? "PM" : "AM"} - ${hour + 1}:30 ${hour + 1 >= 12 ? "PM" : "AM"}`,
                  }));
                }}
                className="w-full px-3 py-2 border border-[#CED8E5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D7CE07]"
              >
                {Array.from({ length: 11 }, (_, i) => i + 8).map((hour) => (
                  <option key={hour} value={hour}>
                    {hour}:00 {hour >= 12 ? "PM" : "AM"}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0C1E33] mb-1">
              Duration (hours)
            </label>
            <select
              value={formData.duration}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  duration: Number(e.target.value),
                }))
              }
              className="w-full px-3 py-2 border border-[#CED8E5] rounded-md focus:outline-none focus:ring-2 focus:ring-[#D7CE07]"
            >
              <option value={1}>1 hour</option>
              <option value={1.5}>1.5 hours</option>
              <option value={2}>2 hours</option>
              <option value={2.5}>2.5 hours</option>
              <option value={3}>3 hours</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0C1E33] mb-1">
              Color
            </label>
            <div className="flex gap-2">
              {colors.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, color: color.value }))
                  }
                  className={`w-8 h-8 rounded-md border-2 ${color.value} ${
                    formData.color === color.value
                      ? "border-[#D7CE07]"
                      : "border-gray-300"
                  }`}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            {event && onDelete && (
              <button
                type="button"
                onClick={handleDelete}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 border border-red-200 rounded-md"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-[#CED8E5] text-[#495D72] rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 font-medium"
            >
              {event ? "Update" : "Add"} Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
