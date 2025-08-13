import { useState } from "react";
import {
  Clock,
  User,
  Filter,
  Download,
  Plus,
  CalendarDays,
  ClipboardCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  Link,
} from "lucide-react";

interface Homework {
  id: number;
  title: string;
  course: string;
  code: string;
  professor: string;
  dueDate: string;
  dueTime: string;
  status: "pending" | "submitted" | "overdue" | "graded";
  priority: "low" | "medium" | "high";
  description: string;
  attachments: string[];
  submissionType: "file" | "text" | "link";
  grade?: string;
  feedback?: string;
}

const homeworkData: Homework[] = [
  {
    id: 1,
    title: "Responsive Web Portfolio",
    course: "Advanced Web Design",
    code: "ITD201",
    professor: "Dr. Johnson",
    dueDate: "2024-01-16",
    dueTime: "11:59 PM",
    status: "pending",
    priority: "high",
    description: "Create a responsive portfolio website showcasing your web design skills using HTML, CSS, and JavaScript.",
    attachments: ["requirements.pdf", "design-guidelines.docx"],
    submissionType: "link",
  },
  {
    id: 2,
    title: "Logo Design Collection",
    course: "Graphic Fundamentals",
    code: "ART101",
    professor: "Prof. Smith",
    dueDate: "2024-01-14",
    dueTime: "6:00 PM",
    status: "submitted",
    priority: "medium",
    description: "Design 5 unique logos for different types of businesses using various design principles.",
    attachments: ["logo-brief.pdf"],
    submissionType: "file",
    grade: "A-",
    feedback: "Excellent work on the logo designs. Great use of color and typography.",
  },
  {
    id: 3,
    title: "Character Animation Sequence",
    course: "3D Animation Techniques",
    code: "ANI301",
    professor: "Dr. Martinez",
    dueDate: "2024-01-12",
    dueTime: "11:59 PM",
    status: "overdue",
    priority: "high",
    description: "Create a 30-second character animation sequence demonstrating walk cycles and basic movements.",
    attachments: ["animation-specs.pdf", "character-model.blend"],
    submissionType: "file",
  },
  {
    id: 4,
    title: "UX Research Report",
    course: "User Experience Research",
    code: "UXD301",
    professor: "Prof. Davis",
    dueDate: "2024-01-20",
    dueTime: "2:00 PM",
    status: "pending",
    priority: "medium",
    description: "Conduct user research and prepare a comprehensive report on usability testing results.",
    attachments: ["research-template.docx"],
    submissionType: "text",
  },
  {
    id: 5,
    title: "Typography Poster Series",
    course: "Graphic Fundamentals",
    code: "ART101",
    professor: "Prof. Smith",
    dueDate: "2024-01-08",
    dueTime: "11:59 PM",
    status: "graded",
    priority: "low",
    description: "Create a series of 3 typographic posters exploring different font families and layouts.",
    attachments: [],
    submissionType: "file",
    grade: "B+",
    feedback: "Good exploration of typography. Consider more contrast in your next designs.",
  },
];

export function HomeworksView() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedHomework, setSelectedHomework] = useState<Homework | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-[#D7CE07] bg-[#D7CE07]/10";
      case "submitted":
        return "text-blue-600 bg-blue-50";
      case "overdue":
        return "text-red-600 bg-red-50";
      case "graded":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-50";
      case "medium":
        return "text-orange-600 bg-orange-50";
      case "low":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "submitted":
        return <CheckCircle className="w-4 h-4" />;
      case "overdue":
        return <XCircle className="w-4 h-4" />;
      case "graded":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const filteredHomework = homeworkData.filter(homework => {
    if (selectedFilter === "all") return true;
    return homework.status === selectedFilter;
  });

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-[#0C1E33] flex items-center gap-3">
            <ClipboardCheck className="w-6 h-6 text-[#D7CE07]" />
            Homeworks
          </h1>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium">
              <Plus className="w-3.5 h-3.5" />
              Submit Work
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
            { key: "all", label: "All Assignments" },
            { key: "pending", label: "Pending" },
            { key: "submitted", label: "Submitted" },
            { key: "overdue", label: "Overdue" },
            { key: "graded", label: "Graded" },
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

      {/* Homework List */}
      <div className="space-y-4 mb-8">
        {filteredHomework.map((homework) => {
          const daysUntilDue = getDaysUntilDue(homework.dueDate);
          
          return (
            <div
              key={homework.id}
              className="bg-white border border-[#CED8E5] rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-[#0C1E33] text-lg">
                      {homework.title}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded-md text-xs font-medium ${getPriorityColor(
                        homework.priority
                      )}`}
                    >
                      {homework.priority} priority
                    </span>
                  </div>
                  <p className="text-[#495D72] text-sm mb-2">
                    {homework.course} ({homework.code}) • {homework.professor}
                  </p>
                  <p className="text-[#495D72] text-sm">
                    {homework.description}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span
                    className={`px-3 py-1 rounded-md text-sm font-medium flex items-center gap-2 ${getStatusColor(
                      homework.status
                    )}`}
                  >
                    {getStatusIcon(homework.status)}
                    {homework.status}
                  </span>
                  {homework.grade && (
                    <span className="px-2 py-1 bg-green-50 text-green-700 text-sm font-semibold rounded">
                      Grade: {homework.grade}
                    </span>
                  )}
                </div>
              </div>

              {/* Due Date and Details */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-[#495D72] text-sm">
                    <CalendarDays className="w-4 h-4" />
                    <span>Due: {new Date(homework.dueDate).toLocaleDateString()} at {homework.dueTime}</span>
                  </div>
                  {homework.status === "pending" && (
                    <div className={`flex items-center gap-2 text-sm ${
                      daysUntilDue <= 1 ? "text-red-600" : daysUntilDue <= 3 ? "text-orange-600" : "text-green-600"
                    }`}>
                      <AlertTriangle className="w-4 h-4" />
                      <span>
                        {daysUntilDue < 0 
                          ? `${Math.abs(daysUntilDue)} days overdue`
                          : daysUntilDue === 0 
                            ? "Due today"
                            : `${daysUntilDue} days left`
                        }
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#495D72] text-sm">Submit via:</span>
                  <span className="px-2 py-1 bg-[#F4F6F7] text-[#495D72] text-xs rounded capitalize">
                    {homework.submissionType}
                  </span>
                </div>
              </div>

              {/* Attachments */}
              {homework.attachments.length > 0 && (
                <div className="mb-4">
                  <p className="text-xs font-medium text-[#495D72] mb-2">Attachments:</p>
                  <div className="flex flex-wrap gap-2">
                    {homework.attachments.map((attachment, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 px-3 py-1 bg-[#F4F6F7] rounded-md text-sm text-[#495D72] hover:bg-gray-200 cursor-pointer"
                      >
                        <FileText className="w-4 h-4" />
                        {attachment}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Feedback */}
              {homework.feedback && (
                <div className="mt-4 pt-4 border-t border-[#CED8E5]">
                  <p className="text-xs font-medium text-[#495D72] mb-2">Teacher Feedback:</p>
                  <p className="text-sm text-[#0C1E33] bg-[#F4F6F7] p-3 rounded">
                    {homework.feedback}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 mt-4 pt-4 border-t border-[#CED8E5]">
                {homework.status === "pending" && (
                  <>
                    <button className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50 text-sm">
                      View Details
                    </button>
                    <button className="px-4 py-2 bg-[#D7CE07] text-[#0C1E33] rounded-md hover:bg-[#D7CE07]/90 text-sm font-medium">
                      Submit Work
                    </button>
                  </>
                )}
                {homework.status === "submitted" && (
                  <button className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50 text-sm">
                    View Submission
                  </button>
                )}
                {homework.status === "graded" && (
                  <button className="px-4 py-2 text-[#495D72] border border-[#CED8E5] rounded-md hover:bg-gray-50 text-sm">
                    View Grade
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
            Due This Week
          </h3>
          <div className="space-y-3">
            {homeworkData
              .filter((hw) => hw.status === "pending" && getDaysUntilDue(hw.dueDate) <= 7)
              .map((homework) => (
                <div key={homework.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[#0C1E33] text-sm">{homework.title}</p>
                    <p className="text-[#495D72] text-xs">{homework.course}</p>
                  </div>
                  <span className="text-xs text-[#495D72]">
                    {getDaysUntilDue(homework.dueDate)} days
                  </span>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-green-500 rounded"></div>
            Recent Grades
          </h3>
          <div className="space-y-3">
            {homeworkData
              .filter((hw) => hw.grade)
              .slice(0, 3)
              .map((homework) => (
                <div key={homework.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[#0C1E33] text-sm">{homework.title}</p>
                    <p className="text-[#495D72] text-xs">{homework.course}</p>
                  </div>
                  <span className="px-2 py-1 bg-green-50 text-green-700 text-xs font-semibold rounded">
                    {homework.grade}
                  </span>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-red-500 rounded"></div>
            Overdue Items
          </h3>
          <div className="space-y-3">
            {homeworkData
              .filter((hw) => hw.status === "overdue")
              .map((homework) => (
                <div key={homework.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[#0C1E33] text-sm">{homework.title}</p>
                    <p className="text-[#495D72] text-xs">{homework.course}</p>
                  </div>
                  <span className="text-xs text-red-600 font-medium">
                    {Math.abs(getDaysUntilDue(homework.dueDate))} days overdue
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
