import { useState } from "react";
import {
  Filter,
  Download,
  TrendingUp,
  TrendingDown,
  Minus,
  BarChart3,
  Calendar,
  User,
  BookOpen,
} from "lucide-react";

interface Grade {
  id: number;
  course: string;
  code: string;
  professor: string;
  currentGrade: string;
  gradePoints: number;
  credits: number;
  assignments: Assignment[];
  attendance: number;
  semester: string;
  year: number;
}

interface Assignment {
  id: number;
  name: string;
  type: "homework" | "exam" | "project" | "quiz";
  grade: string;
  points: number;
  maxPoints: number;
  weight: number;
  dueDate: string;
}

const gradeData: Grade[] = [
  {
    id: 1,
    course: "Advanced Web Design",
    code: "ITD201",
    professor: "Dr. Johnson",
    currentGrade: "A-",
    gradePoints: 3.7,
    credits: 3,
    attendance: 95,
    semester: "Fall",
    year: 2024,
    assignments: [
      {
        id: 1,
        name: "Portfolio Website",
        type: "project",
        grade: "A",
        points: 95,
        maxPoints: 100,
        weight: 30,
        dueDate: "2024-01-15",
      },
      {
        id: 2,
        name: "Midterm Exam",
        type: "exam",
        grade: "B+",
        points: 87,
        maxPoints: 100,
        weight: 25,
        dueDate: "2024-01-10",
      },
      {
        id: 3,
        name: "CSS Grid Assignment",
        type: "homework",
        grade: "A-",
        points: 92,
        maxPoints: 100,
        weight: 15,
        dueDate: "2024-01-08",
      },
    ],
  },
  {
    id: 2,
    course: "Graphic Fundamentals",
    code: "ART101",
    professor: "Prof. Smith",
    currentGrade: "B+",
    gradePoints: 3.3,
    credits: 3,
    attendance: 88,
    semester: "Fall",
    year: 2024,
    assignments: [
      {
        id: 4,
        name: "Logo Design Collection",
        type: "project",
        grade: "B+",
        points: 87,
        maxPoints: 100,
        weight: 35,
        dueDate: "2024-01-14",
      },
      {
        id: 5,
        name: "Typography Quiz",
        type: "quiz",
        grade: "A",
        points: 95,
        maxPoints: 100,
        weight: 10,
        dueDate: "2024-01-05",
      },
    ],
  },
  {
    id: 3,
    course: "3D Animation Techniques",
    code: "ANI301",
    professor: "Dr. Martinez",
    currentGrade: "A",
    gradePoints: 4.0,
    credits: 4,
    attendance: 100,
    semester: "Fall",
    year: 2024,
    assignments: [
      {
        id: 6,
        name: "Character Animation",
        type: "project",
        grade: "A",
        points: 98,
        maxPoints: 100,
        weight: 40,
        dueDate: "2024-01-12",
      },
      {
        id: 7,
        name: "Animation Principles Exam",
        type: "exam",
        grade: "A-",
        points: 92,
        maxPoints: 100,
        weight: 30,
        dueDate: "2024-01-09",
      },
    ],
  },
  {
    id: 4,
    course: "User Experience Research",
    code: "UXD301",
    professor: "Prof. Davis",
    currentGrade: "B",
    gradePoints: 3.0,
    credits: 3,
    attendance: 92,
    semester: "Fall",
    year: 2024,
    assignments: [
      {
        id: 8,
        name: "UX Research Report",
        type: "project",
        grade: "B",
        points: 83,
        maxPoints: 100,
        weight: 35,
        dueDate: "2024-01-20",
      },
      {
        id: 9,
        name: "Usability Testing",
        type: "homework",
        grade: "B+",
        points: 87,
        maxPoints: 100,
        weight: 20,
        dueDate: "2024-01-15",
      },
    ],
  },
];

export function GradeReportView() {
  const [selectedSemester, setSelectedSemester] = useState("current");
  const [selectedCourse, setSelectedCourse] = useState<Grade | null>(null);

  const calculateGPA = () => {
    const totalPoints = gradeData.reduce((sum, course) => sum + (course.gradePoints * course.credits), 0);
    const totalCredits = gradeData.reduce((sum, course) => sum + course.credits, 0);
    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "text-green-600 bg-green-50";
    if (grade.startsWith("B")) return "text-blue-600 bg-blue-50";
    if (grade.startsWith("C")) return "text-yellow-600 bg-yellow-50";
    if (grade.startsWith("D")) return "text-orange-600 bg-orange-50";
    if (grade.startsWith("F")) return "text-red-600 bg-red-50";
    return "text-gray-600 bg-gray-50";
  };

  const getGradeTrend = (gradePoints: number) => {
    if (gradePoints >= 3.5) return { icon: TrendingUp, color: "text-green-600" };
    if (gradePoints >= 3.0) return { icon: Minus, color: "text-yellow-600" };
    return { icon: TrendingDown, color: "text-red-600" };
  };

  const getAttendanceColor = (attendance: number) => {
    if (attendance >= 95) return "text-green-600 bg-green-50";
    if (attendance >= 85) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  return (
    <div className="p-6">
      {/* Header Section */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-[#0C1E33] flex items-center gap-3">
            <BarChart3 className="w-6 h-6 text-[#D7CE07]" />
            Grade Report
          </h1>
          <div className="flex items-center gap-3">
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] text-sm"
            >
              <option value="current">Current Semester</option>
              <option value="spring2024">Spring 2024</option>
              <option value="fall2023">Fall 2023</option>
            </select>
            <button className="flex items-center gap-2 px-3 py-1.5 border border-[#CED8E5] rounded-md text-[#495D72] hover:bg-gray-50 text-sm">
              <Filter className="w-3.5 h-3.5" />
              Filter
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-[#0C1E33] text-white rounded-md hover:bg-[#0C1E33]/90 text-sm font-medium">
              <Download className="w-3.5 h-3.5" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* GPA Summary Card */}
      <div className="bg-white border border-[#CED8E5] rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#495D72] mb-2">Current GPA</h3>
            <p className="text-3xl font-bold text-[#0C1E33]">{calculateGPA()}</p>
            <p className="text-sm text-[#495D72] mt-1">out of 4.00</p>
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#495D72] mb-2">Total Credits</h3>
            <p className="text-3xl font-bold text-[#0C1E33]">
              {gradeData.reduce((sum, course) => sum + course.credits, 0)}
            </p>
            <p className="text-sm text-[#495D72] mt-1">credits earned</p>
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#495D72] mb-2">Courses</h3>
            <p className="text-3xl font-bold text-[#0C1E33]">{gradeData.length}</p>
            <p className="text-sm text-[#495D72] mt-1">this semester</p>
          </div>
          <div className="text-center">
            <h3 className="text-sm font-medium text-[#495D72] mb-2">Avg. Attendance</h3>
            <p className="text-3xl font-bold text-[#0C1E33]">
              {Math.round(gradeData.reduce((sum, course) => sum + course.attendance, 0) / gradeData.length)}%
            </p>
            <p className="text-sm text-[#495D72] mt-1">attendance rate</p>
          </div>
        </div>
      </div>

      {/* Courses Grade Table */}
      <div className="bg-white border border-[#CED8E5] rounded-lg mb-6">
        <div className="p-6 border-b border-[#CED8E5]">
          <h3 className="text-lg font-semibold text-[#0C1E33] flex items-center gap-2">
            <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
            Course Grades
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F4F6F7]">
              <tr>
                <th className="text-left p-4 text-[#495D72] text-sm font-medium">Course</th>
                <th className="text-left p-4 text-[#495D72] text-sm font-medium">Professor</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Credits</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Grade</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">GPA Points</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Attendance</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Trend</th>
                <th className="text-center p-4 text-[#495D72] text-sm font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {gradeData.map((course) => {
                const TrendIcon = getGradeTrend(course.gradePoints).icon;
                const trendColor = getGradeTrend(course.gradePoints).color;
                
                return (
                  <tr key={course.id} className="border-b border-[#CED8E5] hover:bg-[#F4F6F7]">
                    <td className="p-4">
                      <div>
                        <p className="font-semibold text-[#0C1E33]">{course.course}</p>
                        <p className="text-sm text-[#495D72]">{course.code}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-[#495D72]" />
                        <span className="text-[#495D72] text-sm">{course.professor}</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-[#0C1E33] font-medium">{course.credits}</span>
                    </td>
                    <td className="p-4 text-center">
                      <span
                        className={`px-3 py-1 rounded-md text-sm font-semibold ${getGradeColor(
                          course.currentGrade
                        )}`}
                      >
                        {course.currentGrade}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className="text-[#0C1E33] font-medium">{course.gradePoints.toFixed(1)}</span>
                    </td>
                    <td className="p-4 text-center">
                      <span
                        className={`px-2 py-1 rounded-md text-sm font-medium ${getAttendanceColor(
                          course.attendance
                        )}`}
                      >
                        {course.attendance}%
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <TrendIcon className={`w-5 h-5 mx-auto ${trendColor}`} />
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => setSelectedCourse(course)}
                        className="text-[#D7CE07] hover:text-[#D7CE07]/80 text-sm font-medium"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grade Distribution Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-[#D7CE07] rounded"></div>
            Grade Distribution
          </h3>
          <div className="space-y-4">
            {["A", "B", "C", "D", "F"].map((grade) => {
              const count = gradeData.filter((course) => course.currentGrade.startsWith(grade)).length;
              const percentage = (count / gradeData.length) * 100;
              
              return (
                <div key={grade} className="flex items-center gap-4">
                  <span className="w-8 text-[#0C1E33] font-semibold">{grade}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-[#D7CE07] h-2 rounded-full transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-[#495D72] text-sm w-12">{count} courses</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <h3 className="text-lg font-semibold text-[#0C1E33] mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-green-500 rounded"></div>
            Performance Summary
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-[#F4F6F7] rounded">
              <span className="text-[#495D72]">Highest Grade</span>
              <span className="font-semibold text-[#0C1E33]">
                {gradeData.reduce((highest, course) => 
                  course.gradePoints > highest.gradePoints ? course : highest
                ).currentGrade} in {gradeData.reduce((highest, course) => 
                  course.gradePoints > highest.gradePoints ? course : highest
                ).code}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#F4F6F7] rounded">
              <span className="text-[#495D72]">Lowest Grade</span>
              <span className="font-semibold text-[#0C1E33]">
                {gradeData.reduce((lowest, course) => 
                  course.gradePoints < lowest.gradePoints ? course : lowest
                ).currentGrade} in {gradeData.reduce((lowest, course) => 
                  course.gradePoints < lowest.gradePoints ? course : lowest
                ).code}
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#F4F6F7] rounded">
              <span className="text-[#495D72]">Best Attendance</span>
              <span className="font-semibold text-[#0C1E33]">
                {Math.max(...gradeData.map(c => c.attendance))}% in {
                  gradeData.find(c => c.attendance === Math.max(...gradeData.map(c => c.attendance)))?.code
                }
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#F4F6F7] rounded">
              <span className="text-[#495D72]">Credits This Semester</span>
              <span className="font-semibold text-[#0C1E33]">
                {gradeData.reduce((sum, course) => sum + course.credits, 0)} credits
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Course Detail Modal/Expandable Section */}
      {selectedCourse && (
        <div className="bg-white border border-[#CED8E5] rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#0C1E33] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#D7CE07]" />
              {selectedCourse.course} - Detailed Breakdown
            </h3>
            <button
              onClick={() => setSelectedCourse(null)}
              className="text-[#495D72] hover:text-[#0C1E33] text-sm"
            >
              Close
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-[#0C1E33] mb-3">Course Information</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Course Code:</span>
                  <span className="text-[#0C1E33]">{selectedCourse.code}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Professor:</span>
                  <span className="text-[#0C1E33]">{selectedCourse.professor}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Credits:</span>
                  <span className="text-[#0C1E33]">{selectedCourse.credits}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Current Grade:</span>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${getGradeColor(selectedCourse.currentGrade)}`}>
                    {selectedCourse.currentGrade}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#495D72]">Attendance:</span>
                  <span className="text-[#0C1E33]">{selectedCourse.attendance}%</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-[#0C1E33] mb-3">Assignment Breakdown</h4>
              <div className="space-y-3">
                {selectedCourse.assignments.map((assignment) => (
                  <div key={assignment.id} className="border border-[#CED8E5] rounded p-3">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-[#0C1E33] text-sm">{assignment.name}</p>
                        <p className="text-[#495D72] text-xs capitalize">{assignment.type}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getGradeColor(assignment.grade)}`}>
                        {assignment.grade}
                      </span>
                    </div>
                    <div className="flex justify-between text-xs text-[#495D72]">
                      <span>{assignment.points}/{assignment.maxPoints} points</span>
                      <span>{assignment.weight}% weight</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
