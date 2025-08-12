import { ArrowUpDown, MoreVertical } from "lucide-react";

const exams = [
  {
    name: "Graphic Design Fundamentals",
    course: "ART101",
    date: "Jan 25, 2024",
    time: "10:00 AM",
    location: "Design Studio A",
    status: "completed",
  },
  {
    name: "Digital Illustration",
    course: "ART103",
    date: "Feb 5, 2024",
    time: "02:00 PM",
    location: "Computer Lab 2",
    status: "completed",
  },
  {
    name: "UX/UI Design Principles",
    course: "UXD301",
    date: "Mar 10, 2024",
    time: "01:00 PM",
    location: "Design Lab 1",
    status: "upcoming",
  },
  {
    name: "History of Design Essay",
    course: "ART101",
    date: "Apr 2, 2024",
    time: "09:45 AM",
    location: "Lecture Hall B",
    status: "upcoming",
  },
  {
    name: "Product Design Prototype",
    course: "ITD201",
    date: "May 15, 2024",
    time: "11:15 AM",
    location: "Prototype Lab",
    status: "upcoming",
  },
  {
    name: "Color Theory and Application",
    course: "ART103",
    date: "June 8, 2024",
    time: "02:15 PM",
    location: "Design Studio B",
    status: "upcoming",
  },
  {
    name: "Visual Communication Design",
    course: "ART202",
    date: "Nov 20, 2024",
    time: "2:00 PM",
    location: "Design Studio B",
    status: "upcoming",
  },
];

export function ExamBoard() {
  return (
  <div className="bg-white rounded-xl border border-[#CED8E5]">
      {/* Header Line */}
      <div className="border-b border-[#CED8E5] p-0 h-px"></div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-white">
              <th className="text-left p-4 text-[#495D72] text-[13px] font-normal">
                <div className="flex items-center gap-2">
                  Exam Name
                  <ArrowUpDown className="w-4 h-4" />
                </div>
              </th>
              <th className="text-left p-4 text-[#495D72] text-[12px] font-normal">
                <div className="flex items-center gap-2">
                  Course
                  <ArrowUpDown className="w-4 h-4" />
                </div>
              </th>
              <th className="text-left p-4 text-[#495D72] text-[12px] font-normal">
                <div className="flex items-center gap-2">
                  Date
                  <ArrowUpDown className="w-4 h-4" />
                </div>
              </th>
              <th className="text-left p-4 text-[#495D72] text-[12px] font-normal">
                <div className="flex items-center gap-2">
                  Time
                  <ArrowUpDown className="w-4 h-4" />
                </div>
              </th>
              <th className="text-left p-4 text-[#495D72] text-[12px] font-normal">
                <div className="flex items-center gap-2">
                  Location
                  <ArrowUpDown className="w-4 h-4" />
                </div>
              </th>
              <th className="text-left p-4 text-[#495D72] text-[12px] font-normal">
                <div className="flex items-center gap-2">
                  Status
                  <ArrowUpDown className="w-4 h-4" />
                </div>
              </th>
              <th className="w-12"></th>
            </tr>
          </thead>
          <tbody>
            {exams.map((exam, index) => (
              <tr
                key={index}
                className="bg-white border-b border-[#CED8E5] last:border-0"
              >
                <td className="p-4 text-[#0C1E33] text-[13px]">{exam.name}</td>
                <td className="p-4 text-[#0C1E33] text-[13px]">
                  {exam.course}
                </td>
                <td className="p-4 text-[#0C1E33] text-[13px]">{exam.date}</td>
                <td className="p-4 text-[#0C1E33] text-[13px]">{exam.time}</td>
                <td className="p-4 text-[#0C1E33] text-[12px]">
                  {exam.location}
                </td>
                <td className="p-4">
                  <span
                    className={`inline-flex px-2 py-1 rounded text-[10px] font-medium ${
                      exam.status === "completed"
                        ? "bg-[#D9EED1] text-[#61A249]"
                        : "bg-[#CBE6F0] text-[#406978]"
                    }`}
                  >
                    {exam.status === "completed" ? "Completed" : "Upcoming"}
                  </span>
                </td>
                <td className="p-4">
                  <MoreVertical className="w-5 h-5 text-[#0C1E33] cursor-pointer transform rotate-90" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
