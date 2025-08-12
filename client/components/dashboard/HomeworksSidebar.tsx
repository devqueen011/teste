import { ClipboardCheck, ArrowRight } from "lucide-react";
import { Calendar } from "@/components/dashboard/Calendar";

const homeworks = [
  {
    course: "Graphic Fundamentals",
    assignment: "Design Project 1",
    dueDate: "February 10, 2024",
    status: "not-submitted",
  color: "border-gray-200",
  },
  {
    course: "Advanced Web Design",
    assignment: "Responsive Website Project",
    dueDate: "March 5, 2024",
    status: "completed",
  color: "border-gray-200",
  },
  {
    course: "User Experience Research",
    assignment: "Usability Testing Report",
    dueDate: "April 15, 2024",
    status: "in-progress",
  color: "border-gray-200",
  },
  {
    course: "Digital Photography",
    assignment: "Photojournalism Project",
    dueDate: "April 8, 2024",
    status: "not-started",
  color: "border-gray-200",
  },
  {
    course: "3D Animation",
    assignment: "Character Animation Project",
    dueDate: "May 20, 2024",
    status: "not-submitted",
  color: "border-gray-200",
  },
];

export function HomeworksSidebar() {
  return (
  <div className="w-[300px] h-screen bg-white border-l border-[#CED8E5] flex flex-col overflow-y-auto">
      {/* Semester Progress */}
      <div className="p-6 border-b border-[#CED8E5] mt-[10px]">
        <div className="mb-4">
          <div className="text-[#495D72] text-[10px] mb-1">Semester</div>
          <div className="text-[#0C1E33] text-[13px] font-semibold">
            3{" "}
            <span className="text-[#495D72] text-[10px] font-normal">of 8</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#ECEEF3] rounded-full h-1.5">
          <div
            className="bg-[#0C1E33] h-1.5 rounded-full"
            style={{ width: "37.5%" }}
          ></div>
        </div>
      </div>

      {/* Calendar */}
      <div className="px-6 pb-6">
        <Calendar />
      </div>

      {/* Homeworks Section */}
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <ClipboardCheck className="w-5 h-5 text-[#0C1E33]" />
            <h2 className="text-[#0C1E33] text-[13px] font-medium">
              Homeworks
            </h2>
          </div>
          <button className="text-[#2F80ED] text-[12px] font-medium flex items-center gap-2">
            View all
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Homework Cards */}
        <div className="space-y-4">
          {homeworks.map((homework, index) => (
            <div
              key={index}
              className={`border-2 ${homework.color} rounded-md p-3 relative`}
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[#0C1E33] text-[12px] font-medium">
                  {homework.course}
                </h3>
                <div
                  className={`px-2 py-1 rounded text-[7px] font-semibold ${getStatusStyle(homework.status)}`}
                >
                  {getStatusText(homework.status)}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-[#DFE7EE] mb-3"></div>

              {/* Assignment Details */}
              <div className="space-y-3">
                <div>
                  <span className="text-[#0C1E33] text-[12px]">
                    Assignment:{" "}
                  </span>
                  <span className="text-[#0C1E33] text-[12px]">
                    {homework.assignment}
                  </span>
                </div>
                <div>
                  <span className="text-[#0C1E33] text-[12px]">Due Date: </span>
                  <span className="text-[#0C1E33] text-[12px]">
                    {homework.dueDate}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function getStatusStyle(status: string) {
  switch (status) {
    case "completed":
      return "bg-[#D9EED1] text-[#61A249]";
    case "in-progress":
      return "bg-[#F4E7F9] text-[#BB6BD9]";
    case "not-submitted":
      return "bg-[#FFEBDB] text-[#F2994A]";
    case "not-started":
      return "bg-[#FBDDDD] text-[#EB5757]";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function getStatusText(status: string) {
  switch (status) {
    case "completed":
      return "Completed";
    case "in-progress":
      return "In Progress";
    case "not-submitted":
      return "Not Submitted";
    case "not-started":
      return "Not Started";
    default:
      return "Unknown";
  }
}
