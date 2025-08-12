import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { CourseCards } from "./CourseCards";
import { ExamBoard } from "./ExamBoard";
import { HomeworksSidebar } from "./HomeworksSidebar";
import { ScheduleTab } from "./ScheduleTab";

export function TabsDashboard({ activeTab, setActiveTab }) {
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="mb-6">
  <TabsTrigger value="schedule">Schedule</TabsTrigger>
  <TabsTrigger value="courses">Courses</TabsTrigger>
  <TabsTrigger value="exams">Exams</TabsTrigger>
  <TabsTrigger value="homeworks">Homeworks</TabsTrigger>
  <TabsTrigger value="clubs">Clubs</TabsTrigger>
      <TabsContent value="schedule">
        <ScheduleTab />
      </TabsContent>
      </TabsList>
      <TabsContent value="courses">
        <CourseCards />
      </TabsContent>
      <TabsContent value="exams">
        <ExamBoard />
      </TabsContent>
      <TabsContent value="homeworks">
        <HomeworksSidebar />
      </TabsContent>
      <TabsContent value="clubs">
        <div className="p-6 bg-white rounded-md border border-gray-200">
          <h2 className="text-lg font-semibold mb-2 text-[#0C1E33]">Student Clubs</h2>
          <p className="text-[#495D72] text-[13px] mb-4">Explore your interests and meet like-minded students by joining one of our many clubs. Whether you're into sports, arts, or academics, there's a club for you. Find your community!</p>
          <ul className="list-disc pl-6 text-[#0C1E33] text-[13px]">
            <li>Art & Design Club</li>
            <li>Web Development Society</li>
            <li>Photography Group</li>
            <li>Animation Collective</li>
            <li>Sports Club</li>
            <li>Music & Performing Arts</li>
          </ul>
        </div>
      </TabsContent>
    </Tabs>
  );
}
