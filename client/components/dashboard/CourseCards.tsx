import { User, Calendar, Clock, MapPin } from "lucide-react";

const courses = [
  {
    title: "Graphic Fundamentals",
    code: "ART101",
    professor: "Prof. Smith",
    schedule: "Monday & Wednesday",
    time: "9:00 AM - 10:30 AM",
    location: "Design Studio A",
  color: "bg-white",
  },
  {
    title: "Advanced Web Design",
    code: "ITD201",
    professor: "Dr. Johnson",
    schedule: "Tuesday & Thursday",
    time: "1:30 PM - 3:00 PM",
    location: "Computer Lab 3",
  color: "bg-white",
  },
  {
    title: "User Experience Research",
    code: "UXD301",
    professor: "Prof. Davis",
    schedule: "Monday & Saturday",
    time: "11:00 AM - 12:30 AM",
    location: "Design Lab 2",
  color: "bg-white",
  },
  {
    title: "3D Animation Techniques",
    code: "ANI301",
    professor: "Dr. Martinez",
    schedule: "Wednesday",
    time: "2:00 PM - 5:00 PM",
    location: "Animation Studio",
  color: "bg-white",
  },
];

export function CourseCards() {
  return (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
      {courses.map((course, index) => (
        <div
          key={index}
          className={`${course.color} border border-[#CED8E5] rounded-md p-4 relative text-base`}
        >
          {/* Course Title */}
          <h3 className="text-[#262626] text-[13px] font-semibold mb-4 leading-tight">
            {course.title} - {course.code}
          </h3>

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-[#DEE70B] to-transparent mb-4"></div>

          {/* Course Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-[#262626]" />
              <span className="text-[#262626] text-[14px] font-light">
                {course.professor}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#262626]" />
              <span className="text-[#262626] text-[14px] font-light">
                {course.schedule}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#262626]" />
              <span className="text-[#262626] text-[14px] font-light">
                {course.time}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#262626]" />
              <span className="text-[#262626] text-[14px] font-light">
                {course.location}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
