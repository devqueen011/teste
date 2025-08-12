import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { TabsDashboard } from "./TabsDashboard";
import { MainContent } from "./MainContent";
import { ScheduleTab } from "./ScheduleTab";
import { CourseCards } from "./CourseCards";
import { ExamBoard } from "./ExamBoard";
import { HomeworksSidebar } from "./HomeworksSidebar";

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  function renderContent() {
    switch (activeTab) {
      case "schedule":
        return <ScheduleTab />;
      case "courses":
        return <CourseCards />;
      case "exams":
        return <ExamBoard />;
      case "homeworks":
        return <HomeworksSidebar />;
      case "dashboard":
      default:
        return <MainContent />;
    }
  }

  return (
    <div className="flex w-full h-full">
  <Sidebar />
      <div className="flex-1">
        <TabsDashboard activeTab={activeTab} setActiveTab={setActiveTab} />
        {renderContent()}
      </div>
    </div>
  );
}
