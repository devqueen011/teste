import { useState } from "react";
import {
  Clock,
  MapPin,
  User,
  Filter,
  Download,
  Plus,
  CalendarDays,
  FileText,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface Exam {
  id: number;
  course: string;
  code: string;
  professor: string;
  date: string;
  time: string;
  location: string;
  type: "Final" | "Midterm" | "Quiz" | "Project";
  status: "upcoming" | "completed" | "in-progress";
  duration: string;
  materials: string[];
}

const examData: Exam[] = [
  {
    id: 1,
    course: "Advanced Web Design",
    code: "ITD201",
    professor: "Dr. Johnson",
    date: "2024-01-15",
    time: "9:00 AM - 11:00 AM",
    location: "Computer Lab 3",
    type: "Final",
    status: "upcoming",
    duration: "2 hours",
    materials: ["Calculator", "ID Card", "Pen"],
  },
  {
    id: 2,
    course: "Graphic Fundamentals",
    code: "ART101",
    professor: "Prof. Smith",
    date: "2024-01-18",
    time: "2:00 PM - 4:00 PM",
    location: "Design Studio A",
    type: "Project",
    status: "upcoming",
    duration: "2 hours",
    materials: ["Portfolio", "USB Drive"],
  },
  {
    id: 3,
    course: "3D Animation Techniques",
    code: "ANI301",
    professor: "Dr. Martinez",
    date: "2024-01-10",
    time: "10:00 AM - 12:00 PM",
    location: "Animation Studio",
    type: "Midterm",
    status: "completed",
    duration: "2 hours",
    materials: ["Calculator", "ID Card"],
  },
  {
    id: 4,
    course: "User Experience Research",
    code: "UXD301",
    professor: "Prof. Davis",
    date: "2024-01-22",
    time: "1:00 PM - 2:30 PM",
    location: "Design Lab 2",
    type: "Quiz",
    status: "upcoming",
    duration: "1.5 hours",
    materials: ["ID Card", "Pen"],
  },
];

export function ExamBoardView() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "text-[#D7CE07] bg-[#D7CE07]/10";
      case "completed":
        return "text-green-600 bg-green-50";
      case "in-progress":
        return "text-blue-600 bg-blue-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Final":
        return "text-red-600 bg-red-50";
      case "Midterm":
        return "text-orange-600 bg-orange-50";
      case "Quiz":
        return "text-blue-600 bg-blue-50";
      case "Project":
        return "text-purple-600 bg-purple-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const filteredExams = examData.filter(exam => {
    if (selectedFilter === "all") return true;
    return exam.status === selectedFilter;
  });

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-[#0C1E33] flex items-center gap-3">
            <FileText className="w-6 h-6 text-[#D7CE07]" />
            Exam Board
          </h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium">
              <Plus className="w-3.5 h-3.5" />
              Schedule Exam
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

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mb-6">
          {[
            { key: "all", label: "All Exams" },
            { key: "upcoming", label: "Upcoming" },
            { key: "completed", label: "Completed" },
            { key: "in-progress", label: "In Progress" },
          ].map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedFilter(filter.key)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedFilter === filter.key
                  ? "bg-[#D7CE07] text-[#0C1E33]"
                  : "bg-gray-100 text-[#495D72] hover:bg-gray-200"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Exam Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filteredExams.map((exam) => (
          <div
            key={exam.id}
            className="bg-white border border-[#CED8E5] rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedExam(exam)}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-[#0C1E33] text-lg mb-1">
                  {exam.course}
                </h3>
                <p className="text-[#495D72] text-sm">{exam.code}</p>
              </div>
              <div className="flex flex-col gap-2">
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium ${getTypeColor(
                    exam.type
                  )}`}
                >
                  {exam.type}
                </span>
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(
                    exam.status
                  )}`}
                >
                  {exam.status === "upcoming" && <AlertCircle className="w-3 h-3 inline mr-1" />}
                  {exam.status === "completed" && <CheckCircle className="w-3 h-3 inline mr-1" />}
                  {exam.status.replace("-", " ")}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[#495D72] text-sm">
                <CalendarDays className="w-4 h-4" />
                <span>{new Date(exam.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 text-[#495D72] text-sm">
                <Clock className="w-4 h-4" />
                <span>{exam.time} ({exam.duration})</span>
              </div>
              <div className="flex items-center gap-2 text-[#495D72] text-sm">
                <MapPin className="w-4 h-4" />
                <span>{exam.location}</span>
              </div>
              <div className="flex items-center gap-2 text-[#495D72] text-sm">
                <User className="w-4 h-4" />
                <span>{exam.professor}</span>
              </div>
            </div>

            {/* Materials */}
            <div className="mt-4 pt-4 border-t border-[#CED8E5]">
              <p className="text-xs font-medium text-[#495D72] mb-2">Required Materials:</p>
              <div className="flex flex-wrap gap-1">
                {exam.materials.map((material, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded"
                  >
                    {material}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Exams Summary */}
      <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
        <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
          <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
          Next 7 Days
        </h3>
        <div className="space-y-4">
          {examData
            .filter((exam) => exam.status === "upcoming")
            .slice(0, 3)
            .map((exam) => (
              <div
                key={exam.id}
                className="flex items-center justify-between p-4 bg-[#F4F6F7] rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#D7CE07]/20 rounded-lg flex items-center justify-center">
                    <CalendarDays className="w-6 h-6 text-[#D7CE07]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0C1E33] text-sm">
                      {exam.course}
                    </h4>
                    <p className="text-[#495D72] text-sm">
                      {new Date(exam.date).toLocaleDateString()} • {exam.time}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${getTypeColor(
                      exam.type
                    )}`}
                  >
                    {exam.type}
                  </span>
                  <p className="text-[#495D72] text-sm mt-1">{exam.location}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
